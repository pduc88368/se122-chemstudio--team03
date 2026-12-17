# Bảng kiểm kê màn hình

> Bản khởi tạo theo đề. Cả nhóm rà soát và bổ sung trong TASK-02.

| Vai trò | Mục tiêu | Nhiệm vụ | Màn hình | Tệp | CRUD/Trạng thái | Phụ trách |
|---|---|---|---|---|---|---|
| Khách | Giới thiệu khóa | Xem bài & mẫu phân tử công khai | Trang chủ | index.html | R | SV1 |
| Khách | Biết thông tin khóa & đăng ký | Xem danh sách khóa | Trang khóa học | pages/courses.html | R/C | SV1 |
| Khách | Xem học liệu mẫu | Duyệt thư viện mô hình phân tử | Thư viện phân tử | pages/molecule-library.html | R | SV1 |
| Sinh viên | Học bài trực quan | Xem bài giảng kèm mô hình phân tử | Học bài | pages/lesson-view.html | R | SV1 |
| Sinh viên | Cân bằng phương trình | Cân bằng, kiểm tra hệ số | Cân bằng phương trình | pages/equation-balancer.html | R/C/U | SV1 |
| Sinh viên | Luyện tập | Làm bài tập có lời giải | Làm bài tập | pages/practice.html | R/C | SV1 |
| Sinh viên | Kiểm tra kiến thức | Làm đề kiểm tra | Làm đề kiểm tra | pages/exam-taking.html | R/C | SV1 |
| Sinh viên | Theo dõi tiến độ | Xem điểm, lịch sử, tiến độ | Bảng điểm của tôi | pages/my-progress.html | R | SV1 |
| Giảng viên | Dựng học liệu | Soạn bài giảng, nhúng mô hình | Soạn bài giảng | pages/lesson-editor.html | C/R/U/D | SV2 |
| Giảng viên | Tạo mô hình phân tử | Dựng mô hình, mô tả liên kết | Thiết kế phân tử | pages/molecule-editor.html | C/R/U/D | SV2 |
| Giảng viên | Giao bài/đề & chấm | Quản lý bài tập, đề, chấm | Quản lý bài & chấm | pages/assignment-manager.html | C/R/U | SV2 |
| Giảng viên | Xem thống kê lớp | Điểm, độ khó, sinh viên yếu | Thống kê lớp học | pages/class-stats.html | R | SV2 |
| Quản trị viên | Quản lý tài khoản | Duyệt/hủy tài khoản | Quản lý tài khoản | pages/admin-users.html | C/R/U/D | SV3 |
| Quản trị viên | Quản lý chương | Tạo, sắp xếp chương | Quản lý chương | pages/admin-topics.html | C/R/U/D | SV3 |
| Quản trị viên | Cấu hình & báo cáo | Cấu hình, báo cáo tổng | Bảng điều khiển admin | pages/admin-dashboard.html | R/U | SV3 |
| Dùng chung | Đăng nhập / đăng ký | Xác thực, phân quyền | Đăng nhập, Đăng ký, Quên mật khẩu, 403 | pages/login.html, register.html, forgot-password.html, 403.html | C/R | SV3 |
| Dùng chung | Tài khoản cá nhân | Hồ sơ, cài đặt, thông báo | Hồ sơ, Cài đặt, Thông báo, 404 | pages/profile.html, settings.html, notifications.html, 404.html | R/U | SV3 |

**Trạng thái cần bao phủ:** Đang tải · Rỗng · Thành công · Lỗi · Vô hiệu hóa · Đang chờ · Bị từ chối · Hoàn thành · Đã hủy/Lưu trữ (khi phù hợp).
