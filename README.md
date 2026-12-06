# Hệ thống Quản lý Học tập Trực tuyến (E-Learning / LMS)

Dự án đồ án xây dựng hệ thống **E-Learning / LMS** theo kiến trúc tách biệt **ASP.NET Core Web API (.NET 10)** và **ReactJS 18 + Tailwind CSS + Redux Toolkit**.

## Cấu trúc thư mục
- `ELearning.API/`: Backend RESTful API (14 bảng chuẩn 3NF, EF Core Code-First, JWT + Refresh Token Rotation, DTO Validation, Pagination, VNPay Sandbox, Cloudinary/Local Upload).
- `elearning-client/`: Frontend SPA (ReactJS 18, Vite, Tailwind CSS, Redux Toolkit, Axios Interceptors).

## Hướng dẫn chạy nhanh (Local Demo)

### 1. Chạy Backend (ASP.NET Core Web API)
```bash
cd ELearning.API
dotnet run
```
- API chạy tại: `http://localhost:5000`
- Swagger UI: `http://localhost:5000/swagger`
- Mặc định dùng **SQLite** (`elearning.db`) và tự động tạo dữ liệu mẫu (`DbSeeder`) để chạy ngay không cần cài đặt SQL Server.
- Để chuyển sang **SQL Server 2022**: mở `ELearning.API/appsettings.json`, đổi `"DatabaseProvider": "SqlServer"` và cập nhật chuỗi kết nối `SqlServerConnection`.

### 2. Chạy Frontend (ReactJS + Vite)
```bash
cd elearning-client
npm install
npm run dev
```
- Ứng dụng chạy tại: `http://localhost:5173`

## Tài khoản Demo (Mật khẩu chung: `123456`)
| Vai trò | Email |
|---|---|
| Học viên (Student) | `student@elearning.vn` |
| Giảng viên (Instructor) | `instructor@elearning.vn` |
| Quản trị viên (Admin) | `admin@elearning.vn` |
