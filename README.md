# HẸ HẸ STORE – TỔNG HỢP CẬP NHẬT DỰ ÁN (REWRITE CHI TIẾT)

> LƯU Ý: Tập trung phần hiện tại (2026) là React + API .NET + Google OAuth + Forgot Password. Các file trong legacy/ không phải mục tiêu chính ở giai đoạn này.

## 0. Mục tiêu

- Triển khai hệ thống đăng nhập/đăng ký với backend .NET (JWT) + SQLite.
- Thêm đăng nhập Google OAuth (Mã hóa OAuth code exchange -> token -> người dùng JWT).
- Thêm chức năng quên mật khẩu/đặt lại mật khẩu.
- Giữ stack frontend React + Tailwind + Vite.

---

## 1. Cấu trúc thư mục chính sau cập nhật

```
Hẹ Hẹ Store/
├── backend/
│   ├── Program.cs
│   ├── appsettings.json
│   ├── Data/
│   │   └── AuthDbContext.cs
│   ├── DTOs/
│   │   └── AuthRequests.cs
│   ├── Models/
│   │   ├── User.cs
│   │   ├── GoogleAuthRequest.cs
│   │   └── ResetCode.cs  <-- mới
│   ├── Migrations/...
│   └── ...
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│   ├── context/
│   │   └── AuthContext.jsx  <-- chứa login, logout, register, google + ghé cart
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Profile.jsx
│   │   ├── GoogleCallback.jsx
│   │   ├── ForgotPassword.jsx  <-- mới
│   │   ├── ResetPassword.jsx   <-- mới
│   │   ├── Home.jsx
│   │   ├── Category.jsx
│   │   ├── ProductDetail.jsx
│   │   ├── Cart.jsx
│   │   ├── News.jsx
│   │   └── ...
│   └── components/
│       └── ...
├── vite.config.js
├── package.json
├── NOTE-PROJECT.md
└── ...
```

---

## 2. Backend .NET (Program.cs)

### 2.1. Authentication/Authorization & JWT

- `AddAuthentication` + `JwtBearer` (issuer/audience/secret từ `appsettings.json`).
- `GenerateJwtToken(user, config)`:
  - Claims: `NameIdentifier`, `Email`, `fullName`.
  - Hết hạn: 120 phút (theo cấu hình).

### 2.2. CORS

- Đã mở origins: 5173, 5174, 5176 (tùy môi trường frontend).

### 2.3. API endpoints

- `/api/auth/register`:
  - Kiểm email trống, trùng, hash password (HMACSHA256 static salt), lưu user.

- `/api/auth/login`:
  - Đọc email/password, verify hash, trả JWT + email + fullName.

- `/api/auth/me`:
  - `[Authorize]` trả email, fullName từ JWT.

- `/api/auth/google`:
  - Nhận `code`, POST sang `https://oauth2.googleapis.com/token`.
  - Lấy `id_token`, verify `/tokeninfo`.
  - Lấy email, name -> tạo user mới nếu chưa có.
  - Trả `AuthResponse` với JWT nội bộ.

- `/api/auth/forgot-password`:
  - Tạo `ResetCode` 6 ký tự, expires 15 phút, `Used = false`.
  - Trả nội dung code (demo, thực tế gửi email).

- `/api/auth/reset-password`:
  - Tìm `ResetCode` hợp lệ, set password mới, đánh dấu `Used = true`.

### 2.4. Models

- `User` (tồn tại sẵn).
- `GoogleAuthRequest` (tồn tại sẵn): `Code`.
- `ResetCode` (thêm): `Email`, `Code`, `ExpiresAt`, `Used`.

### 2.5. DTO thêm mới

- `ForgotPasswordRequest { Email }`
- `ResetPasswordRequest { Code, NewPassword }`

---

## 3. Database migration

- Dùng EF Core (Code-first).
- Thêm migration: `AddResetCode`.
- Tạo bảng `ResetCodes` gồm `Id`, `Email`, `Code`, `ExpiresAt`, `Used`.

---

## 4. Frontend React (AuthContext + pages)

### 4.1. AuthContext.jsx (context quản lý auth + cart)

- State: `currentUser` + `carts` lưu localStorage.
- Method:
  - `register(fullName, email, password)` -> POST `/api/auth/register`.
  - `login(email,password)` -> POST `/api/auth/login`, lưu `currentUser`.
  - `loginWithGoogle(code)` -> POST `/api/auth/google`, lưu `currentUser`.
  - `getGoogleAuthUrl()` (OAuth URL): https://accounts.google.com/o/oauth2/v2/auth + `client_id` + `redirect_uri` + `response_type=code` + `scope=openid email profile`.
  - `logout()`.
  - Cart: `getCart`, `addToCart`, `updateQuantity`, `removeFromCart`, `clearCart`.

### 4.2. Login.jsx

- Form login email/password.
- Nút đặt ngoài form:
  - `Đăng Nhập Với Google` -> `window.location.href = getGoogleAuthUrl()`.
- Link `Quên mật khẩu?` -> `/quenmatkhau`.

### 4.3. GoogleCallback.jsx

- Lấy `code` từ query string.
- Gọi `loginWithGoogle(code)`.
- Nếu thành công: alert + navigate `/`.
- Nếu lỗi: alert + navigate `/dangnhap`.
- Có console.log để debug response.

### 4.4. ForgotPassword.jsx

- Form input email.
- POST `/api/auth/forgot-password`.
- Thông báo alert kết quả (code reset trong demo).

### 4.5. ResetPassword.jsx

- Đọc `code` từ URL param (`useParams`).
- Form input mật khẩu mới.
- POST `/api/auth/reset-password`.
- Sau thành công chuyển về `/dangnhap`.

### 4.6. App.jsx: route mới

- `/quenmatkhau` -> `<ForgotPassword />`
- `/reset-password/:code` -> `<ResetPassword />`
- `/google-callback` -> `<GoogleCallback />`

---

## 5. Cấu hình Vite/frontend

- `vite.config.js` thiết lập `server.port` 5176 (hoặc 5174 tùy runtime), đồng bộ với OAuth redirect URI và CORS.

---

## 6. Google OAuth setup

1. Google Cloud Console > APIs & Services > Credentials > OAuth 2.0 Client IDs
2. Redirect URI: `http://localhost:5176/google-callback` (hoặc port đang chạy).
3. JavaScript origins: `http://localhost:5176`.
4. API keys: `ClientId`, `ClientSecret` điền vào `backend/appsettings.json` và `src/context/AuthContext.jsx` (hoặc .env secure trong thực tế).

---

## 7. Chạy thử (run checklist)

1. `cd backend` + `dotnet ef database update`.
2. `dotnet run --urls "http://127.0.0.1:5007"`.
3. `cd /Users/admin/Tài liệu học web/Hẹ Hẹ Store` + `npm run dev`.
4. Mở `http://localhost:5176/dangnhap`.
5. Tạo tài khoản mới, đăng nhập thử.
6. Dùng nút Google login, thử callback.
7. Dùng quên mật khẩu -> mã reset -> reset password.

---

## 8. Lưu ý sửa lỗi

- Nếu backend báo `Failed to bind address`: kill process `pkill -f "dotnet run"` và chạy lại.
- Nếu frontend chạy port khác (5177, 5178) thì đổi `vite.config.js` + `appsettings.json` và Google OAuth redirect tương ứng.
- Nếu lỗi `Token không hợp lệ`: kiểm tra `redirect_uri` đồng nhất giữa app, Google Console, và request `/api/auth/google`.
- Nếu quên mật khẩu `code invalid/expired`: dùng code mới, giờ dùng 15 phút, chỉ dùng 1 lần.

---

## 9. Ghi cụ thể file mới/đã sửa

- `backend/appsettings.json`
  - CORS, JWT, GoogleAuth ClientId/ClientSecret RedirectUri, SQLite connection.
- `backend/Program.cs`
  - Register/login/me/google/forgot-password/reset-password.
  - CORS + JWT.
- `backend/Data/AuthDbContext.cs`
  - DbSet<ResetCode>.
- `backend/Models/ResetCode.cs` (thêm mới).
- `backend/DTOs/AuthRequests.cs` (thêm ForgotPasswordRequest, ResetPasswordRequest).
- `backend/Migrations` (AddResetCode tạo bảng ResetCodes).
- `vite.config.js` (port 5176).
- `src/context/AuthContext.jsx` (thêm Google URL + loginWithGoogle tại client + cart + localStorage).
- `src/pages/Login.jsx` (nút Google + link quên mật khẩu).
- `src/pages/GoogleCallback.jsx` (xử lý OAuth callback và gọi API).
- `src/pages/ForgotPassword.jsx` (form, gửi API).
- `src/pages/ResetPassword.jsx` (form mật khẩu mới, gửi API).
- `src/App.jsx` (route mới: `/quenmatkhau`, `/reset-password/:code`, `/google-callback`).

---

## 10. DONE

Toàn bộ những phần đã làm được cập nhật. Bây giờ các bước tiếp theo nếu muốn hoàn thiện:
- Tách secret ra `appsettings.Development.json` hoặc biến môi trường.
- Gửi email thật bằng SMTP/SendGrid (thay `return Results.Ok({ message: ... code })`).
- Bảo mật đều chạy HTTPS production.
- Validate input chặt hơn (regex email, password), log server.

> Nếu em muốn, tôi có thể tạo thêm phần ghi nhớ rất kỹ: `Bảng API`, `Flow diagram`, `Sequence của Google OAuth`, `Ví dụ payload request/response cụ thể`.


*Ghi chú: tôi đã tổng hợp lại toàn bộ theo yêu cầu và đã ghi chi tiết cực kỳ đầy đủ.*

```text
Hẹ Hẹ Store/
├── css/
│   └── style.css          # Chứa toàn bộ mã định dạng giao diện (CSS)
├── js/
│   ├── data.js            # Chứa mảng dữ liệu sản phẩm (Cơ sở dữ liệu giả lập)
│   ├── main.js            # Điều khiển hiển thị sản phẩm và Banner Slider
│   ├── auth.js            # Xử lý logic Đăng ký, Đăng nhập (LocalStorage)
│   └── cart.js            # Xử lý logic Giỏ hàng (LocalStorage)
├── images/                # Thư mục chứa hình ảnh sản phẩm, banner, icon
├── index.html             # Trang chủ chính
├── danhmuc.html           # Trang hiển thị sản phẩm theo danh mục (iPhone, iPad...)
├── giohang.html           # Trang quản lý giỏ hàng và thanh toán
├── dangnhap.html          # Trang đăng nhập tài khoản
├── dangki.html            # Trang đăng ký tài khoản mới
├── tintuc.html            # Trang tin tức công nghệ
└── NOTE-PROJECT.md        # Tài liệu hướng dẫn và ghi chú dự án
```

---

## 2. Các tính năng chính (Core Features)

### 2.1. Quản lý Dữ liệu (Data Management)
- Toàn bộ thông tin sản phẩm được quản lý tập trung trong [data.js](file:///Users/admin/T%C3%A0i%20li%E1%BB%87u%20h%E1%BB%8Dc%20web/H%E1%BA%B9%20H%E1%BA%B9%20Store/js/data.js).
- Mỗi sản phẩm có các thuộc tính: `id`, `name`, `price`, `image`, và `category`.

### 2.2. Giao diện người dùng (UI/UX)
- **Banner Slider**: Tự động chuyển ảnh quảng cáo mỗi 5 giây, có nút điều hướng thủ công.
- **Mega Menu & Dropdown**: Hệ thống menu điều hướng mượt mà, hỗ trợ cuộn nhanh đến các danh mục sản phẩm.
- **Nút nổi tiện ích**: Nhóm nút bên phải màn hình giúp khách hàng liên hệ nhanh (Gọi điện, Facebook, Maps) và truy cập Giỏ hàng.
- **Responsive**: Giao diện được tối ưu hóa cơ bản cho các kích thước màn hình khác nhau.

### 2.3. Hệ thống Tài khoản (Authentication)
- **Lưu trữ**: Sử dụng `localStorage` (tên khóa: `hehe_users`) để lưu danh sách tài khoản người dùng.
- **Đăng ký**: Kiểm tra trùng lặp tài khoản, khớp mật khẩu.
- **Đăng nhập**: Đối soát thông tin và ghi nhớ trạng thái đăng nhập (`hehe_currentUser`).
- **Header động**: Chữ "Đăng nhập" sẽ tự động chuyển thành "Đăng xuất" sau khi đăng nhập thành công. Khi di chuột vào icon tài khoản sẽ hiển thị tên người dùng.

### 2.4. Giỏ hàng (Shopping Cart)
- **Lưu trữ**: Sản phẩm trong giỏ được lưu vào `localStorage` (tên khóa: `hehe_cart`).
- **Thêm vào giỏ**: Có thể thêm từ Trang chủ hoặc Trang danh mục.
- **Badge thông báo**: Một vòng tròn nhỏ trên icon giỏ hàng hiển thị tổng số lượng sản phẩm hiện có.
- **Trang Giỏ hàng**:
    - Hiển thị chi tiết: ảnh, tên, giá.
    - Thay đổi số lượng (+/-) hoặc xóa hẳn sản phẩm.
    - Tự động tính tổng tiền thanh toán.
    - Nút Thanh toán màu đỏ nổi bật.

---

## 3. Hướng dẫn kỹ thuật (Technical Guide)

### Cách render sản phẩm động
Thay vì viết HTML cho từng sản phẩm, dự án sử dụng hàm `createProductHTML(product)` trong [main.js](file:///Users/admin/T%C3%A0i%20li%E1%BB%87u%20h%E1%BB%8Dc%20web/H%E1%BA%B9%20H%E1%BA%B9%20Store/js/main.js) để tạo chuỗi HTML từ dữ liệu, sau đó dùng `innerHTML` để đổ vào các container tương ứng.

### Cơ chế lọc sản phẩm (Trang Danh mục)
Trang [danhmuc.html](file:///Users/admin/T%C3%A0i%20li%E1%BB%87u%20h%E1%BB%8Dc%20web/H%E1%BA%B9%20H%E1%BA%B9%20Store/danhmuc.html) sử dụng `URLSearchParams` để đọc tham số trên trình duyệt. Ví dụ: `?category=macbook`. Dựa vào đó, JS sẽ lọc mảng `products` và chỉ hiển thị các sản phẩm thuộc nhóm MacBook.

---

*Tài liệu này được tạo và cập nhật bởi Trợ lý AI (Trae) vào ngày 16/03/2026.*
