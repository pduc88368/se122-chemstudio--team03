# TASK-08 · Bố cục và điều hướng

[Thẻ Trello](https://trello.com/c/wV55D7c0) · Nhánh `feature/layout-nav` → `dev`

Mở [layout-demo.html](../pages/layout-demo.html) bằng trình duyệt sau khi tải dự án. Chọn vai trò để thử menu, đường dẫn, thông báo và chế độ sáng/tối. Bản này dùng liên kết nội trang để nhóm xem được bố cục khi các trang nghiệp vụ chưa sẵn sàng. Đăng xuất trong bản xem thử chỉ chuyển về Khách.

## Dùng trong trang ở thư mục pages

```html
<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Bài giảng</title>
  <link rel="stylesheet" href="../css/style.css">
  <link rel="stylesheet" href="../css/responsive.css">
  <script src="../js/main.js"></script>
</head>
<body>
  <main><h1>Bài giảng</h1></main>
  <script>
    ChemLayout.mount({role: 'teacher'});
    ChemLayout.toast('Đã tải bài giảng.', 'success');
  </script>
</body>
</html>
```

- Đặt mã gọi sau phần tử main duy nhất. Khung giữ lại main và các sự kiện đã gắn. Nếu gọi lại mount, khung cũ được thay thế.
- Ở thư mục gốc, bỏ tiền tố ../ trong ba đường dẫn. Menu lấy thư mục gốc từ địa chỉ của js/main.js, kể cả khi triển khai trong thư mục con. Tên tệp xác định trang đang chọn.
- TASK-11 đang có header, footer và sự kiện menu riêng. Khi tích hợp, chỉ giữ một bộ điều hướng. Thay header, footer, liên kết bỏ qua và phần xử lý menu trong home.js cùng lúc. Giữ các đường dẫn nội trang trong nội dung chính. Kiểm tra lại CSS riêng của trang chủ.
- TASK-26 truyền vai trò từ phiên đã xác thực và hàm đăng xuất thật, ví dụ `ChemLayout.mount({role: session.role, onLogout: logout})`. Dùng guest, student, teacher hoặc admin. Giá trị lạ trở về guest. Nếu thiếu hàm đăng xuất, hệ thống hiện lỗi. Menu chỉ điều khiển hiển thị. TASK-26 kiểm tra quyền truy cập và chuyển đến login.html hoặc 403.html khi cần.
- Sau khi khởi tạo, dùng `ChemLayout.toast(message, kind)` với info, success hoặc error. Thông báo lỗi giữ nguyên tới khi đóng hoặc thay thế. Nội dung được chèn dưới dạng văn bản.
- Đặt `data-theme="dark"` trên html để dùng giao diện tối. Nạp CSS trang riêng sau hai tệp dùng chung và giới hạn quy tắc vào nội dung của main.

## Kiểm tra trước khi duyệt

1. Chọn từng vai trò. Khách có 5 mục, Sinh viên 5, Giảng viên 4, Quản trị viên 3. Kiểm tra tên trang đang chọn và liên kết tài khoản.
2. Thử 320, 375, 768, 1440 px. Từ 961 px có thanh bên. Ở màn hình nhỏ, mở menu, dùng Tab và Escape rồi kiểm tra vị trí con trỏ bàn phím.
3. Kiểm tra liên kết bỏ qua điều hướng, quay về đầu trang, đóng thông báo, đổi sáng/tối, chuyển về Khách và thử tải lại.
4. Trang đích thật, xác thực, lưu phiên và ghi dữ liệu thuộc các task nghiệp vụ. Khi các trang đó được gộp, kiểm tra lại liên kết trên bản tích hợp.
