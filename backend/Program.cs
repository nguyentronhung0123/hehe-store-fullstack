using BackendAuth.Data;
using BackendAuth.DTOs;
using BackendAuth.Models;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;

var builder = WebApplication.CreateBuilder(args);

// Configuration
var configuration = builder.Configuration;

builder.Services.AddDbContext<AuthDbContext>(options =>
    options.UseSqlServer(configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,
        ValidIssuer = configuration["JwtSettings:Issuer"],
        ValidAudience = configuration["JwtSettings:Audience"],
        IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(configuration["JwtSettings:SecretKey"]!)),
        ClockSkew = TimeSpan.Zero
    };
});

builder.Services.AddAuthorization();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.WithOrigins("http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:5174", "http://127.0.0.1:5174", "http://localhost:5176", "http://127.0.0.1:5176")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

var app = builder.Build();

app.UseCors();
app.UseHttpsRedirection();
app.UseAuthentication();
app.UseAuthorization();

app.MapPost("/api/auth/register", async (RegisterRequest request, AuthDbContext db) =>
{
    if (string.IsNullOrWhiteSpace(request.Email) || string.IsNullOrWhiteSpace(request.Password) || string.IsNullOrWhiteSpace(request.FullName))
        return Results.BadRequest(new { message = "FullName, email và password không được để trống." });

    var exists = await db.Users.AnyAsync(u => u.Email.ToLower() == request.Email.Trim().ToLower());
    if (exists)
        return Results.BadRequest(new { message = "Email đã tồn tại." });

    var user = new User
    {
        Email = request.Email.Trim().ToLower(),
        FullName = request.FullName.Trim(),
        PasswordHash = HashPassword(request.Password)
    };

    db.Users.Add(user);
    await db.SaveChangesAsync();

    return Results.Ok(new { message = "Đăng ký thành công" });
});

app.MapPost("/api/auth/login", async (LoginRequest request, AuthDbContext db) =>
{
    if (string.IsNullOrWhiteSpace(request.Email) || string.IsNullOrWhiteSpace(request.Password))
        return Results.BadRequest(new { message = "Email và password không được để trống." });

    var user = await db.Users.FirstOrDefaultAsync(u => u.Email == request.Email.Trim().ToLower());
    if (user == null || !VerifyPassword(request.Password, user.PasswordHash))
        return Results.BadRequest(new { message = "Email hoặc mật khẩu không đúng." });

    var token = GenerateJwtToken(user, configuration);
    var response = new AuthResponse
    {
        Token = token,
        Email = user.Email,
        FullName = user.FullName
    };
    return Results.Ok(response);
});

app.MapGet("/api/auth/me", [Microsoft.AspNetCore.Authorization.Authorize] (ClaimsPrincipal user) =>
{
    var email = user.FindFirst(ClaimTypes.Email)?.Value;
    var fullName = user.FindFirst("fullName")?.Value;
    return Results.Ok(new { email, fullName });
});

app.MapPost("/api/auth/google", async (GoogleAuthRequest request, AuthDbContext db, IConfiguration config) =>
{
    try
    {
        if (string.IsNullOrWhiteSpace(request.Code))
            return Results.BadRequest(new { message = "Code không được để trống." });

        var http = new HttpClient();
        var tokenResp = await http.PostAsync("https://oauth2.googleapis.com/token", new FormUrlEncodedContent(new Dictionary<string, string>
        {
            ["code"] = request.Code,
            ["client_id"] = config["GoogleAuth:ClientId"]!,
            ["client_secret"] = config["GoogleAuth:ClientSecret"]!,
            ["redirect_uri"] = config["GoogleAuth:RedirectUri"]!,
            ["grant_type"] = "authorization_code"
        }));

        if (!tokenResp.IsSuccessStatusCode)
        {
            var err = await tokenResp.Content.ReadAsStringAsync();
            return Results.BadRequest(new { message = "Xác thực Google thất bại.", detail = err });
        }

        var tokenJson = await tokenResp.Content.ReadAsStringAsync();
        using var doc = System.Text.Json.JsonDocument.Parse(tokenJson);
        if (!doc.RootElement.TryGetProperty("id_token", out var idTokenEl))
            return Results.BadRequest(new { message = "Không nhận được id_token." });

        var idToken = idTokenEl.GetString();
        if (string.IsNullOrEmpty(idToken))
            return Results.BadRequest(new { message = "id_token trống." });

        var verifyResp = await http.GetAsync($"https://oauth2.googleapis.com/tokeninfo?id_token={idToken}");
        if (!verifyResp.IsSuccessStatusCode)
            return Results.BadRequest(new { message = "Token Google không hợp lệ." });

        var verifyJson = await verifyResp.Content.ReadAsStringAsync();
        using var verifyDoc = System.Text.Json.JsonDocument.Parse(verifyJson);
        var payload = verifyDoc.RootElement;
        var email = payload.GetProperty("email").GetString();
        var name = payload.GetProperty("name").GetString();
        if (email == null) return Results.BadRequest(new { message = "Google không trả email." });

        var user = await db.Users.FirstOrDefaultAsync(u => u.Email == email);
        if (user == null)
        {
            user = new User
            {
                Email = email,
                FullName = name ?? email,
                PasswordHash = HashPassword(Guid.NewGuid().ToString())
            };
            db.Users.Add(user);
            await db.SaveChangesAsync();
        }

        var jwt = GenerateJwtToken(user, config);
        return Results.Ok(new AuthResponse { Token = jwt, Email = user.Email, FullName = user.FullName });
    }
    catch (Exception ex)
    {
        return Results.BadRequest(new { message = "Lỗi server.", detail = ex.Message });
    }
});

app.MapPost("/api/auth/forgot-password", async (ForgotPasswordRequest request, AuthDbContext db) =>
{
    if (string.IsNullOrWhiteSpace(request.Email))
        return Results.BadRequest(new { message = "Email không được để trống." });

    var user = await db.Users.FirstOrDefaultAsync(u => u.Email == request.Email.Trim().ToLower());
    if (user == null)
        return Results.BadRequest(new { message = "Email không tồn tại." });

    var code = Guid.NewGuid().ToString().Substring(0, 6).ToUpper();
    var resetCode = new ResetCode
    {
        Email = request.Email.Trim().ToLower(),
        Code = code,
        ExpiresAt = DateTime.UtcNow.AddMinutes(15)
    };
    db.ResetCodes.Add(resetCode);
    await db.SaveChangesAsync();

    // Simulate sending email
    return Results.Ok(new { message = $"Code reset: {code} (trong thực tế sẽ gửi email)" });
});

app.MapPost("/api/auth/reset-password", async (ResetPasswordRequest request, AuthDbContext db) =>
{
    if (string.IsNullOrWhiteSpace(request.Code) || string.IsNullOrWhiteSpace(request.NewPassword))
        return Results.BadRequest(new { message = "Code và mật khẩu mới không được để trống." });

    var resetCode = await db.ResetCodes.FirstOrDefaultAsync(r => r.Code == request.Code.Trim().ToUpper() && !r.Used && r.ExpiresAt > DateTime.UtcNow);
    if (resetCode == null)
        return Results.BadRequest(new { message = "Code không hợp lệ hoặc đã hết hạn." });

    var user = await db.Users.FirstOrDefaultAsync(u => u.Email == resetCode.Email);
    if (user == null)
        return Results.BadRequest(new { message = "User không tồn tại." });

    user.PasswordHash = HashPassword(request.NewPassword);
    resetCode.Used = true;
    await db.SaveChangesAsync();

    return Results.Ok(new { message = "Mật khẩu đã được reset thành công." });
});

app.Run();


static string HashPassword(string password)
{
    using var hmac = new HMACSHA256(Encoding.UTF8.GetBytes("SOME_STATIC_SALT_12345"));
    var hashed = hmac.ComputeHash(Encoding.UTF8.GetBytes(password));
    return Convert.ToBase64String(hashed);
}

static bool VerifyPassword(string password, string hash)
{
    var hashed = HashPassword(password);
    return hash == hashed;
}

static string GenerateJwtToken(User user, IConfiguration configuration)
{
    var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(configuration["JwtSettings:SecretKey"]!));
    var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);
    var claims = new[]
    {
        new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
        new Claim(ClaimTypes.Email, user.Email),
        new Claim("fullName", user.FullName),
    };

    var token = new JwtSecurityToken(
        issuer: configuration["JwtSettings:Issuer"],
        audience: configuration["JwtSettings:Audience"],
        claims: claims,
        expires: DateTime.UtcNow.AddMinutes(int.Parse(configuration["JwtSettings:ExpiryMinutes"] ?? "120")),
        signingCredentials: creds);

    return new JwtSecurityTokenHandler().WriteToken(token);
}
