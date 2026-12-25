# Báo cáo sử dụng AI (AI Usage Disclosure)

Mỗi thành viên ghi lại theo mẫu dưới đây cho từng lần dùng AI đáng kể.

| Thành viên | Task | Công cụ | Prompt chính | Phần AI sinh | Phần tự chỉnh sửa | Lỗi gặp phải | Cách kiểm chứng | Điều học được |
|---|---|---|---|---|---|---|---|---|
| SV1 – Lã Anhduy | | | | | | | | |
| SV2 – Đúc Phạm Minh | | | | | | | | |
| SV3 – Nguyễn Đức An | | | | | | | | |
| Cả nhóm | TASK-01 | Claude Code | Khởi tạo repo, cấu trúc thư mục, README quy tắc Git | Cấu trúc thư mục, README, mẫu PR, các file docs khởi tạo | | | | |
| Cả nhóm | TASK-02 | Claude Code | Lập bảng kiểm kê màn hình, sơ đồ trang, luồng người dùng từ đề bài | screen-list.md, sitemap.md, user-flows.md (sơ đồ Mermaid) | | | | |
| SV2 – Đúc Phạm Minh | TASK-09 | Claude Code | Làm module vẽ mô hình phân tử theo dữ liệu molecules của TASK-07, mockup S10 và design system TASK-03 | js/modules/molecule.js, css/molecule.css, pages/molecule-demo.html, docs/molecule-module.md | | Thứ tự nguyên tố trong thông báo hóa trị chưa theo công thức; vẽ lại vào cùng khung làm gắn trùng sự kiện nút phóng to | Kiểm thử góc liên kết, hóa trị, công thức bằng Node; chạy thử trang demo với json-server và ChemLayout | |

## Tính năng mock và thật

| Tính năng | Mock (giả lập) | Thật |
|---|---|---|
| Dữ liệu | JSON Server (db.json) | |
