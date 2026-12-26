# Báo cáo sử dụng AI (AI Usage Disclosure)

Mỗi thành viên ghi lại theo mẫu dưới đây cho từng lần dùng AI đáng kể.

| Thành viên | Task | Công cụ | Prompt chính | Phần AI sinh | Phần tự chỉnh sửa | Lỗi gặp phải | Cách kiểm chứng | Điều học được |
|---|---|---|---|---|---|---|---|---|
| SV1 – Lã Anhduy | | | | | | | | |
| SV2 – Đúc Phạm Minh | TASK-05 | OpenAI Codex | Dựng 4 mockup giảng viên và đưa lên GitHub | Bố cục S09–S12 trên máy tính và điện thoại, dữ liệu mẫu, tệp .fig, ảnh PNG và prototype HTML | | Không đọc được checklist Trello riêng | Đối chiếu bảng màn hình và luồng L3, L4 của nhóm, xem ảnh xuất. Chưa kiểm tra trong Figma. | |
| SV2 – Đúc Phạm Minh | TASK-07 | Codex | Làm task tiếp theo theo thẻ Trello | Dữ liệu mẫu, API và hướng dẫn | | | JSON Server trong bộ nhớ, kiểm tra CRUD, lọc, lỗi 404, hủy và tải đồng thời | |
| SV3 – Nguyễn Đức An | | | | | | | | |
| Cả nhóm | TASK-01 | Claude Code | Khởi tạo repo, cấu trúc thư mục, README quy tắc Git | Cấu trúc thư mục, README, mẫu PR, các file docs khởi tạo | | | | |
| Cả nhóm | TASK-02 | Claude Code | Lập bảng kiểm kê màn hình, sơ đồ trang, luồng người dùng từ đề bài | screen-list.md, sitemap.md, user-flows.md (sơ đồ Mermaid) | | | | |
| SV2 | TASK-02 | OpenAI Codex | Bổ sung các điểm thiếu của Task 2 | Quyền xem trước, điều hướng, trạng thái lỗi, đăng ký khóa và tiến độ học tập | | | Đối chiếu bảng màn hình, sơ đồ trang, luồng và db.json | |
| SV2 – Đúc Phạm Minh | TASK-09 | Claude Code | Làm module vẽ mô hình phân tử theo dữ liệu molecules của TASK-07, mockup S10 và design system TASK-03 | js/modules/molecule.js, css/molecule.css, pages/molecule-demo.html, docs/molecule-module.md | | Thứ tự nguyên tố trong thông báo hóa trị chưa theo công thức; vẽ lại vào cùng khung làm gắn trùng sự kiện nút phóng to | Kiểm thử góc liên kết, hóa trị, công thức bằng Node; chạy thử trang demo với json-server và ChemLayout | |
| SV2 – Đúc Phạm Minh | TASK-10 | Claude Code | Làm module bảng tuần hoàn 118 nguyên tố, tìm kiếm, lọc nhóm, tính khối lượng mol, dùng dữ liệu elements của TASK-07 | assets/data/elements.js, js/modules/periodic-table.js, css/periodic-table.css, pages/periodic-table-demo.html, docs/periodic-table-module.md | | Ô quá rộng làm bảng tràn khung chi tiết; chọn nguyên tố làm cuộn cả trang | Kiểm thử dữ liệu, công thức, khối lượng mol bằng Node; chạy thử với json-server trên Chrome ở 375, 1000, 1536 px và chế độ tối | |

## TASK-08 · Bố cục chung

Theo yêu cầu làm và đồng bộ TASK-08, OpenAI Codex hỗ trợ viết khung điều hướng, CSS responsive, trang minh họa và hướng dẫn tích hợp. Đã chạy thử trên Chrome ở 320, 375, 768 và 1440 px với bốn vai trò. Chuyển vai trò chỉ mô phỏng trong trang xem thử. Thành viên phụ trách bổ sung phần tự chỉnh sửa và bài học sau khi kiểm tra.

## Tính năng mock và thật

| Tính năng | Mock (giả lập) | Thật |
|---|---|---|
| Dữ liệu | JSON Server (db.json) | |

### TASK-03 · Bổ sung thư viện

OpenAI Codex hỗ trợ bổ sung màu H, O, C, N, tài liệu và bản thiết kế Figma theo yêu cầu hoàn thiện TASK-03. Đã đối chiếu bảng màu với CSS, xem ảnh xuất từ Figma và mở lại tệp dự phòng bằng OpenPencil để kiểm tra 52 lớp chữ. Chưa thử nhập tệp dự phòng vào Figma. Thành viên phụ trách tự ghi nhận phần chỉnh sửa và kinh nghiệm sau khi kiểm tra.
