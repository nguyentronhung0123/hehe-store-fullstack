# HẸ HẸ STORE - PREVIEW TOÀN BỘ DỰ ÁN

## 1) Mục tiêu dự án
- Xây dựng website bán lẻ Apple (iPhone, iPad, MacBook, phụ kiện) với hai phiên bản:
  1. Template Vanilla JS (thư mục `legacy/`): HTML/CSS/JS thuần, localStorage cho auth & cart.
  2. Phiên bản React + Vite + Tailwind (thư mục `src/`).

## 2) Cấu trúc chính
### 2.1. Gốc (root)
- `index.html`: entry nền tảng Vite/React.
- `package.json`: scripts dev/build/preview, dependencies React/Vite/Tailwind.
- `tailwind.config.js`, `postcss.config.js`, `vite.config.js`.

### 2.2. Legacy (Vanilla JS)
- `legacy/index.html`, `danhmuc.html`, `giohang.html`, `dangnhap.html`, `dangki.html`, `tintuc.html`, `profile.html`, `chitietsanpham.html`.
- `legacy/css/style.css`
- `legacy/js/data.js`, `main.js`, `auth.js`, `cart.js`, `detail.js`.

### 2.3. React (src)
- `src/App.jsx`: router + layout chung.
- `src/main.jsx`: mount React App.
- `src/index.css` + Tailwind CSS.
- `src/components`: `Header`, `Footer`, `BannerSlider`, `ProductCard`, `FloatButtons`.
- `src/pages`: `Home`, `Category`, `ProductDetail`, `Cart`, `Login`, `Register`, `Profile`, `News`.
- `src/context/AuthContext.jsx`.
- `src/data/products.js`.

## 3) Tính năng đã hoàn thành
### 3.1. Cả hai phiên bản
- Danh sách sản phẩm render động.
- Lọc theo danh mục.
- Xem chi tiết sản phẩm.
- Thêm/xóa/sửa giỏ hàng.
- Hiển thị tổng tiền.
- Header/footer chung.

### 3.2. Legacy (Vanilla)
- Authentication bằng `localStorage`:
  - Lưu người dùng tại `hehe_users`, trạng thái hiện tại `hehe_currentUser`.
  - Đăng ký kiểm tra trùng tài khoản, mật khẩu khớp.
  - Đăng nhập xử lý sai/đúng.
- Giỏ hàng `hehe_cart`: thêm, tăng giảm, xoá.
- Trình bày giao diện nhanh, responsive cơ bản.
- Banner slider tự động/next/prev.

### 3.3. React
- Router với các đường dẫn:
  - `/` home.
  - `/danhmuc/:category` danh mục.
  - `/sanpham/:id` chi tiết.
  - `/giohang` giỏ hàng.
  - `/dangnhap`, `/dangki`, `/profile`, `/tintuc`.
- `AuthContext` cung cấp login/logout và state user.
- `FloatButtons` hỗ trợ liên hệ nhanh và truy cập giỏ.
- Component hóa dễ mở rộng.

## 4) Các file quan trọng
- `NOTE-PROJECT.md`: tài liệu kỹ thuật & hướng dẫn.
- `legacy/js/data.js`: dữ liệu sản phẩm cũ.
- `src/data/products.js`: dữ liệu sản phẩm React.
- `src/App.jsx`: định tuyến + layout.
- `src/context/AuthContext.jsx`: auth context.
- `src/components/*`: giao diện tái sử dụng.

## 5) Cách chạy
1. `npm install`
2. `npm run dev`
3. Mở `http://localhost:5173`

## 6) Ghi chú
- Phiên bản React hiện tại chạy tốt với Vite + Tailwind.
- Phiên bản legacy là bản demo CDN thuần để xem nhanh mà không cần build.

---

> File preview được tạo tự động vào ngày 20/03/2026.
