USE AppeatDB;
GO

IF COL_LENGTH('dbo.Users','PasswordHash') IS NULL
BEGIN
    ALTER TABLE dbo.Users ADD PasswordHash NVARCHAR(MAX) NOT NULL DEFAULT '';
END

IF COL_LENGTH('dbo.Users','CreatedAt') IS NULL
BEGIN
    ALTER TABLE dbo.Users ADD CreatedAt DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME();
END

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_Users_Email' AND object_id = OBJECT_ID('dbo.Users'))
BEGIN
    CREATE UNIQUE INDEX IX_Users_Email ON dbo.Users (Email);
END
