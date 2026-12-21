# TASK-04 · Mockup Figma – 8 màn hình Khách + Sinh viên (SV1)

[**Mở bản thiết kế bổ sung (SVG)**](./task-04.svg) · [Trello TASK-04](https://trello.com/c/aYJO9GGI) · [PR #5](https://github.com/pduc88368/se122-chemstudio--team03/pull/5)

Mỗi hàng trong SVG trình bày một màn hình theo thứ tự từ trái sang phải gồm wireframe, desktop và mobile. Cuối bản vẽ có ba trạng thái dùng chung. Dữ liệu khóa học, điểm và thời gian làm bài là ví dụ minh họa.

Trên mobile, menu thu gọn thay thanh điều hướng. Nội dung chính đứng trước phần hỗ trợ (đề cương, thông tin nguyên tử, lời giải hoặc lịch sử). Nút chính rộng toàn vùng nội dung. Khi không có kết quả, người học có thể xóa bộ lọc. Khi mất kết nối, người học có thể thử lại.

- **Phụ trách:** SV1 – Lã Anhduy
- **Nhánh:** `design/sv1-mockups`
- **Link Figma:** https://www.figma.com/design/VnnNO4kCYEaryOn7X02Eap
- **Đồng bộ Design System (TASK-03):** Đã đồng bộ bảng màu (`--color-primary: #2563eb`, `--color-success: #16a34a`, `--color-warning: #f59e0b`, `--color-danger: #dc2626`, `--color-bg: #f8fafc`, `--color-surface: #ffffff`, `--color-text: #1e293b`, `--color-muted: #64748b`, `--color-border: #e2e8f0`), spacing (`4/8/12/16/24/32px`) và radius (`6/10/16px`) theo `css/style.css` và `docs/design-system.md`.

## Danh sách 8 màn hình (Desktop `1440×900` + Mobile `375×812`)

1. `index.html` — Trang chủ
2. `courses.html` — Danh sách khóa học
3. `molecule-library.html` — Thư viện phân tử
4. `lesson-view.html` — Học bài
5. `equation-balancer.html` — Cân bằng phương trình
6. `practice.html` — Làm bài tập
7. `exam-taking.html` — Làm đề kiểm tra
8. `my-progress.html` — Bảng điểm của tôi

## Trạng thái UI đã bao phủ

- Đang tải (`.loading`)
- Rỗng (`.empty-state`)
- Lỗi (`.error-message`)
