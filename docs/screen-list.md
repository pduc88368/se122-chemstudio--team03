# Bảng kiểm kê màn hình

Danh sách toàn bộ màn hình cần xây dựng để nghiệp vụ chạy từ đầu đến cuối. Mỗi dòng tương ứng với một tệp HTML và một video OBS. TASK-26 và TASK-27 mỗi thẻ phụ trách nhiều màn hình.

Xem thêm: [Sơ đồ trang](sitemap.md) · [Luồng người dùng](user-flows.md)

## 1. Bảng tổng

| Mã | Vai trò | Mục tiêu | Nhiệm vụ | Màn hình | Tệp | CRUD | Phụ trách | Trello |
|---|---|---|---|---|---|---|---|---|
| S01 | Khách | Giới thiệu khóa | Xem bài & mẫu phân tử công khai | Trang chủ | index.html | R | SV1 | TASK-11 |
| S02 | Khách | Biết thông tin khóa & đăng ký | Xem, lọc danh sách khóa | Danh sách khóa học | pages/courses.html | R/C | SV1 | TASK-12 |
| S03 | Khách | Xem học liệu mẫu | Duyệt thư viện mô hình phân tử | Thư viện phân tử | pages/molecule-library.html | R | SV1 | TASK-13 |
| S04 | Sinh viên | Học bài trực quan | Xem bài giảng kèm mô hình, mô phỏng | Học bài tương tác | pages/lesson-view.html | R/C/U | SV1 | TASK-14 |
| S05 | Sinh viên | Cân bằng phương trình | Nhập phản ứng, cân bằng, kiểm tra | Cân bằng phương trình | pages/equation-balancer.html | R/C/U | SV1 | TASK-15 |
| S06 | Sinh viên | Luyện tập | Làm bài tập có lời giải | Làm bài tập | pages/practice.html | R/C | SV1 | TASK-16 |
| S07 | Sinh viên | Kiểm tra kiến thức | Làm đề có giờ, nộp bài | Làm đề kiểm tra | pages/exam-taking.html | R/C | SV1 | TASK-17 |
| S08 | Sinh viên | Theo dõi tiến độ | Xem điểm, lịch sử, tiến độ | Bảng điểm & tiến độ | pages/my-progress.html | R | SV1 | TASK-18 |
| S09 | Giảng viên | Dựng học liệu | Soạn bài giảng, nhúng mô hình | Soạn bài giảng | pages/lesson-editor.html | C/R/U/D | SV2 | TASK-19 |
| S10 | Giảng viên | Tạo mô hình phân tử | Đặt nguyên tử, liên kết, hình dạng | Thiết kế phân tử | pages/molecule-editor.html | C/R/U/D | SV2 | TASK-20 |
| S11 | Giảng viên | Giao bài/đề & chấm | Quản lý câu hỏi, đề, chấm, phản hồi | Quản lý bài & chấm | pages/assignment-manager.html | C/R/U | SV2 | TASK-21 |
| S12 | Giảng viên | Nắm tình hình lớp | Xem điểm, độ khó, SV yếu | Thống kê lớp học | pages/class-stats.html | R | SV2 | TASK-22 |
| S13 | Quản trị viên | Quản lý tài khoản | Duyệt/hủy, gán vai trò | Quản lý tài khoản | pages/admin-users.html | C/R/U/D | SV3 | TASK-23 |
| S14 | Quản trị viên | Quản lý chương trình | Tạo, sắp xếp chương | Quản lý chương | pages/admin-topics.html | C/R/U/D | SV3 | TASK-24 |
| S15 | Quản trị viên | Cấu hình & báo cáo | Xem số liệu tổng, cấu hình | Bảng điều khiển admin | pages/admin-dashboard.html | R/U | SV3 | TASK-25 |
| S16 | Dùng chung | Vào hệ thống | Đăng nhập theo vai trò | Đăng nhập | pages/login.html | R | SV3 | TASK-26 |
| S17 | Dùng chung | Tạo tài khoản | Đăng ký (chờ admin duyệt) | Đăng ký | pages/register.html | C | SV3 | TASK-26 |
| S18 | Dùng chung | Lấy lại mật khẩu | Gửi yêu cầu đặt lại | Quên mật khẩu | pages/forgot-password.html | C | SV3 | TASK-26 |
| S19 | Dùng chung | Chặn sai quyền | Báo không có quyền truy cập | 403 | pages/403.html | – | SV3 | TASK-26 |
| S20 | Dùng chung | Quản lý thông tin cá nhân | Xem, sửa hồ sơ | Hồ sơ | pages/profile.html | R/U | SV3 | TASK-27 |
| S21 | Dùng chung | Tùy chỉnh | Đổi mật khẩu, chế độ tối/sáng | Cài đặt | pages/settings.html | R/U | SV3 | TASK-27 |
| S22 | Dùng chung | Nhận tin | Xem, đánh dấu đã đọc thông báo | Thông báo | pages/notifications.html | R/U | SV3 | TASK-27 |
| S23 | Dùng chung | Báo trang không tồn tại | Quay về trang chủ | 404 | pages/404.html | – | SV3 | TASK-27 |

**Tổng:** 23 màn hình · SV1: 8 · SV2: 4 · SV3: 11 (3 admin + 8 dùng chung, phần lớn là trang đơn giản).

## 2. Chi tiết từng màn hình

Cột **Trạng thái** liệt kê các trạng thái giao diện bắt buộc phải làm cho màn hình đó (Đang tải · Rỗng · Thành công · Lỗi · Vô hiệu hóa · Đang chờ · Bị từ chối · Hoàn thành · Đã hủy/Lưu trữ).

### SV1 – Khách + Sinh viên

| Mã | Thành phần chính | Dữ liệu (db.json) | Trạng thái | Đi tới |
|---|---|---|---|---|
| S01 | Banner giới thiệu, thẻ khóa nổi bật, 3 phân tử mẫu, nút Đăng ký | courses, molecules | Đang tải, Rỗng, Lỗi | S02, S03, S16, S17 |
| S02 | Ô tìm kiếm, lọc theo học kỳ, card khóa học, modal syllabus, form đăng ký khóa | courses, chapters, enrollments | Đang tải, Rỗng (không khớp bộ lọc), Lỗi, Thành công (đã đăng ký) | S16 hoặc S17 (khách), S04 (sinh viên đã đăng ký khóa) |
| S03 | Lưới phân tử, tìm theo công thức/tên, lọc theo hình dạng, khung xem SVG + tooltip nguyên tử | molecules, elements | Đang tải, Rỗng, Lỗi | S16 (khách), S04 (sinh viên) |
| S04 | Mục lục chương, nội dung bài, mô hình phân tử, bảng tuần hoàn, mô phỏng phản ứng từng bước, nút "Đã học" | chapters, lessons, molecules, elements, enrollments, lessonProgress | Đang tải, Rỗng (chương chưa có bài), Lỗi, Hoàn thành (đã học) | S02, S05, S06, S08 |
| S05 | Ô nhập chất tham gia / sản phẩm, nút Cân bằng, bảng đếm nguyên tử 2 vế, lịch sử | elements, balancerHistory | Đang tải, Lỗi (công thức sai), Thành công (đã cân bằng), Rỗng (chưa có lịch sử) | S06 |
| S06 | Danh sách bài tập theo chương, khung làm bài, máy tính mol/nồng độ, lời giải | assignments, questions, elements | Đang tải, Rỗng, Thành công/Sai, Hoàn thành | S08 |
| S07 | Thông tin đề, đồng hồ đếm ngược, câu hỏi, điều hướng câu, nút Nộp, kết quả | exams, questions, attempts | Đang tải, Rỗng, Lỗi, Vô hiệu hóa (đề chưa mở/đã đóng), Đang chờ (chờ chấm), Hoàn thành (đã nộp) | S08 |
| S08 | Thẻ tổng quan điểm, thanh tiến độ theo chương, bảng lịch sử làm bài, lọc chương | attempts, chapters, lessons, enrollments, lessonProgress | Đang tải, Rỗng (chưa làm bài nào), Lỗi | S04, S07 |

### SV2 – Giảng viên

| Mã | Thành phần chính | Dữ liệu (db.json) | Trạng thái | Đi tới |
|---|---|---|---|---|
| S09 | Danh sách bài giảng, form soạn bài (tiêu đề, chương, nội dung), chọn phân tử nhúng, nút Lưu nháp / Xuất bản / Đóng | lessons, chapters, molecules | Đang tải, Rỗng, Lỗi (validation), Thành công, Đã hủy/Lưu trữ (đóng bài) | S10, S11 qua menu, xem trước ngay tại S09 (dùng giao diện S04) |
| S10 | Danh sách mô hình, khung vẽ: chọn nguyên tố, đặt nguyên tử, nối liên kết, chọn hình dạng, xem trước | molecules, elements | Đang tải, Rỗng, Lỗi (validation), Thành công, Đã hủy/Lưu trữ | S09 |
| S11 | Tab Ngân hàng câu hỏi / Bài tập / Đề kiểm tra / Chấm bài; form tạo đề, giao lớp, đặt thời gian; bảng bài nộp, ô điểm + nhận xét | questions, assignments, exams, attempts | Đang tải, Rỗng, Lỗi tải hoặc lưu (giữ điểm và nhận xét, cho phép thử lại), Đang chờ (chưa chấm), Hoàn thành (đã chấm), Đã hủy (đề bị hủy) | S09 qua menu, S12 |
| S12 | Thẻ số liệu, biểu đồ phân bố điểm, bảng độ khó câu hỏi, danh sách SV yếu theo chương, bộ lọc lớp/đề | attempts, questions, users, chapters | Đang tải, Rỗng (chưa có bài nộp), Lỗi | S11 |

### SV3 – Quản trị viên + Dùng chung

| Mã | Thành phần chính | Dữ liệu (db.json) | Trạng thái | Đi tới |
|---|---|---|---|---|
| S13 | Bảng tài khoản, tìm kiếm, lọc theo vai trò/trạng thái, nút Duyệt / Từ chối / Vô hiệu hóa, gán vai trò, hộp xác nhận | users | Đang tải, Rỗng, Lỗi, Đang chờ (chờ duyệt), Bị từ chối, Vô hiệu hóa | S15 |
| S14 | Danh sách chương theo khóa, form thêm/sửa chương, sắp xếp thứ tự, hủy chương | courses, chapters, lessons | Đang tải, Rỗng, Lỗi, Đã hủy/Lưu trữ | S15 |
| S15 | Thẻ số liệu (người dùng theo vai trò, bài giảng, mô hình, đề), biểu đồ hoạt động, form cấu hình | users, lessons, molecules, exams, settings | Đang tải, Lỗi, Thành công (lưu cấu hình) | S13, S14 |
| S16 | Form email + mật khẩu, nhớ đăng nhập, liên kết Quên mật khẩu / Đăng ký | users | Lỗi (sai thông tin), Vô hiệu hóa (tài khoản bị khóa), Đang chờ (chưa được duyệt) | Trang chính theo vai trò, S17, S18 |
| S17 | Form họ tên, email, mật khẩu, nhập lại, chọn vai trò (SV/GV) | users | Lỗi (validation, email trùng), Đang chờ (đã gửi, chờ duyệt) | S16 |
| S18 | Form email, thông báo đã gửi | users | Lỗi (email không tồn tại), Thành công | S16 |
| S19 | Thông báo không có quyền, nút về trang chính | – | – | Trang chính theo vai trò |
| S20 | Ảnh đại diện, thông tin cá nhân, form sửa | users | Đang tải, Lỗi (validation), Thành công | S21 |
| S21 | Đổi mật khẩu, bật/tắt chế độ tối, tùy chọn thông báo | users, settings | Lỗi (mật khẩu cũ sai), Thành công | S20 |
| S22 | Danh sách thông báo, lọc đã đọc/chưa đọc, đánh dấu tất cả đã đọc | notifications | Đang tải, Rỗng, Lỗi | Trang liên quan đến thông báo |
| S23 | Thông báo trang không tồn tại, nút về trang chủ | – | – | S01 |

## 3. Đăng ký khóa học và tiến độ

| Màn hình | Tập dữ liệu trong `db.json` | Quy tắc |
|---|---|---|
| S02 | `enrollments` gồm `id`, `studentId`, `courseId`, `enrolledAt` | Mỗi sinh viên chỉ đăng ký một lần cho mỗi khóa. Nếu đã có bản ghi, hiện **Vào học**. |
| S04 | `lessonProgress` gồm `id`, `studentId`, `lessonId`, `completedAt` | Khi chọn **Đã học**, tạo hoặc cập nhật một bản ghi cho cặp sinh viên và bài học. Chỉ cập nhật giao diện sau khi lưu thành công. |
| S08 | `enrollments`, `chapters`, `lessons`, `lessonProgress` | Với từng khóa đã đăng ký, chia số bài đã học còn xuất bản cho tổng số bài đang xuất bản. Đếm mỗi bài một lần. Nếu mẫu số bằng 0, hiện **Chưa có bài giảng**. |

`studentId`, `courseId` và `lessonId` lần lượt tham chiếu đến `users.id`, `courses.id` và `lessons.id`. Thời gian lưu theo ISO 8601. Điểm bài làm lấy từ `attempts` riêng với tiến độ học bài.

## 4. Quy ước chung cho mọi màn hình

- Header và menu dùng chung (TASK-08), menu đổi theo vai trò đang đăng nhập.
- Trang của vai trò nào thì kiểm tra vai trò đó khi tải trang; sai vai trò → chuyển tới `403.html`, chưa đăng nhập → chuyển tới `login.html`.
- Mọi danh sách lấy từ mock API đều có trạng thái **Đang tải**, **Rỗng**, **Lỗi**.
- Với dữ liệu nghiệp vụ, thay "Xóa" bằng **Hủy / Lưu trữ / Đóng / Vô hiệu hóa**.
