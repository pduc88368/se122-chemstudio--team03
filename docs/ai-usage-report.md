# Báo cáo sử dụng AI (AI Usage Disclosure)

> **Task:** TASK-30 · **Nhánh:** `docs/final` · **Phụ trách:** Cả nhóm  
> **Yêu cầu:** Mỗi sinh viên khai báo đầy đủ **Công cụ**, **Prompt chính**, **Phần AI sinh**, **Phần tự sửa**, **Cách kiểm chứng**, **Điều học được** (và **Lỗi gặp phải** nếu có) cho từng lần sử dụng AI đáng kể.

Các dòng có đánh dấu **`[SV tự bổ sung]`** là phần cá nhân mà công cụ AI không thể tự suy diễn từ lịch sử Git — mỗi thành viên vui lòng tự điền trung thực trước khi gộp `docs/final` → `dev` → `main`.

---

## 1. Bảng tổng hợp khai báo sử dụng AI

| Thành viên | Task | Nguồn / Nhánh | Công cụ | Prompt chính | Phần AI sinh | Phần tự chỉnh sửa | Lỗi gặp phải | Cách kiểm chứng | Điều học được |
|---|---|---|---|---|---|---|---|---|---|
| Cả nhóm | TASK-01 | `dev` | Claude Code | Khởi tạo repo, cấu trúc thư mục, README quy tắc Git | Cấu trúc thư mục, README, mẫu PR, các file docs khởi tạo | `[SV tự bổ sung]` | `[SV tự bổ sung]` | `[SV tự bổ sung]` | `[SV tự bổ sung]` |
| Cả nhóm | TASK-02 | `dev` | Claude Code | Lập bảng kiểm kê màn hình, sơ đồ trang, luồng người dùng từ đề bài | `screen-list.md`, `sitemap.md`, `user-flows.md` (sơ đồ Mermaid) | `[SV tự bổ sung]` | `[SV tự bổ sung]` | `[SV tự bổ sung]` | `[SV tự bổ sung]` |
| SV1 – Lã Anhduy | TASK-04 | `design/sv1-mockups` (PR #5) | `[SV tự bổ sung]` | `[SV tự bổ sung]` | `[SV tự bổ sung]` | `[SV tự bổ sung]` | `[SV tự bổ sung]` | `[SV tự bổ sung]` | `[SV tự bổ sung]` |
| SV1 – Lã Anhduy | TASK-11 | `feature/index` (PR #6) | ChatGPT Codex | Làm tiếp task sau TASK-04 theo Trello | HTML, CSS, JS, JSON, kiểm thử và tài liệu trang chủ (`index.html`, `assets/data/home.json`) | Chưa ghi nhận — `[SV1 tự bổ sung]` | Chưa có dữ liệu khóa học và trang đăng ký trên `dev` | Edge 320–1440 px, lọc không dấu, câu hỏi, biểu mẫu, lỗi và tải lại | `[SV1 tự bổ sung]` |
| SV2 – Đúc Phạm Minh | TASK-02 (bổ sung) | `docs/task-02-screen-flows` (PR #2) | OpenAI Codex | Bổ sung các điểm thiếu của Task 2 | Quyền xem trước trong S09, điều hướng, trạng thái lỗi S11, `enrollments` và `lessonProgress` | `[SV2 tự bổ sung]` | `[SV2 tự bổ sung]` | Đối chiếu bảng màn hình, sơ đồ trang, luồng người dùng và `db.json` | `[SV2 tự bổ sung]` |
| SV2 – Đúc Phạm Minh | TASK-03 (bổ sung) | `design/task-03-completion` (PR #8) | OpenAI Codex | Hoàn thiện TASK-03, bổ sung bảng màu nguyên tố và thư viện Figma | Màu H/O/C/N, màu lỗi nền tối, bảng SVG, tệp `.fig` dự phòng và tài liệu | `[SV2 tự bổ sung]` | Chưa thử nhập tệp dự phòng vào Figma; bản trực tuyến dùng Inter, CSS dùng Arial | Đối chiếu 4 mã màu với Figma, xem sáng/tối, kiểm tra 52 lớp chữ bằng OpenPencil | `[SV2 tự bổ sung]` |
| SV2 – Đúc Phạm Minh | TASK-05 | `design/sv2-mockups` (PR #1) | OpenAI Codex | Dựng 4 mockup giảng viên và đưa lên GitHub | Bố cục S09–S12 (desktop & mobile), dữ liệu mẫu, tệp `.fig`, ảnh PNG và `prototype.html` | `[SV2 tự bổ sung]` | Không đọc được checklist Trello riêng; chưa mở kiểm tra trực tiếp trong Figma | Đối chiếu bảng màn hình và luồng L3, L4; xem ảnh PNG xuất ở 1440×900 và 375×812 | `[SV2 tự bổ sung]` |
| SV2 – Đúc Phạm Minh | TASK-07 | `feature/mock-api` (PR #7) | Codex | Làm task tiếp theo theo thẻ Trello | Dữ liệu mẫu 63 bản ghi (`db.json`), `js/api.js` và hướng dẫn tích hợp trong README | `[SV2 tự bổ sung]` | Chưa kiểm tra tích hợp trực tiếp trên trình duyệt | Chạy JSON Server với bản sao trong bộ nhớ; kiểm tra số lượng, liên kết, lọc, CRUD, lỗi 404, hủy và tải đồng thời | `[SV2 tự bổ sung]` |
| SV2 – Đúc Phạm Minh | TASK-08 | `feature/layout-nav` (PR #9) | OpenAI Codex | Làm và đồng bộ TASK-08 | Khung header/sidebar/footer/breadcrumb, CSS responsive, `pages/layout-demo.html` và hướng dẫn tích hợp | `[SV2 tự bổ sung]` | Chuyển vai trò mới ở mức mô phỏng (xác thực thuộc TASK-26) | Chạy thử trên Chrome ở 320, 375, 768 và 1440 px với 4 vai trò; kiểm tra 23 tuyến điều hướng | `[SV2 tự bổ sung]` |
| SV3 – Nguyễn Đức An | TASK-03 | `design/design-system` (PR #3 – merged) | `[SV3 tự bổ sung]` | `[SV3 tự bổ sung]` | `[SV3 tự bổ sung]` | `[SV3 tự bổ sung]` | `[SV3 tự bổ sung]` | `[SV3 tự bổ sung]` | `[SV3 tự bổ sung]` |
| SV3 – Nguyễn Đức An | TASK-06 | `design/sv3-mockups` (PR #10 – merged) | `[SV3 tự bổ sung]` | `[SV3 tự bổ sung]` | `[SV3 tự bổ sung]` | `[SV3 tự bổ sung]` | **Cảnh báo:** 12 tệp trong `design/mockups/sv3/` trên `dev` đang rỗng (1 byte) | Cần kiểm tra lại và đẩy nội dung thực tế | `[SV3 tự bổ sung]` |
| Cả nhóm (do SV3 yêu cầu) | TASK-30 | `docs/final` | Antigravity (Gemini) | Làm TASK-30 trên repo `se122-chemstudio--team03`: cập nhật README (hướng dẫn json-server, bảng kiểm kê, link), báo cáo AI từng SV, kiểm tra video OBS `SVx-yy-screen-name.mp4` | Bản cập nhật `README.md` và `docs/ai-usage-report.md` dựa trên `dev` + 7 PR mở; bảng kiểm tra 0/23 video OBS | `[SV3 tự bổ sung]` | Máy cục bộ chưa có `git`, `gh`, `node`, `npm`; repo chưa có video OBS và link Figma/Trello đầy đủ | Gọi GitHub API rà soát đủ 12 nhánh, 10 PR, danh sách tệp, `db.json` và đối chiếu `docs/screen-list.md` | `[SV3 tự bổ sung]` |

---

## 2. Khai báo cá nhân theo từng thành viên

### SV1 – Lã Anhduy (`la-anhduy`)

- **Công cụ đã dùng:** ChatGPT Codex (ghi nhận tại PR #6 – TASK-11); `[SV1 tự bổ sung nếu có công cụ khác cho TASK-04, TASK-12..18]`.
- **Prompt chính:**
  - TASK-11: *"Làm tiếp task sau TASK-04 theo Trello"*
  - TASK-04 / các task khác: `[SV1 tự bổ sung]`
- **Phần AI sinh:** HTML, CSS, JS, JSON (`assets/data/home.json`), tài liệu và kiểm thử cho trang chủ S01 (`index.html`).
- **Phần tự sửa:** `[SV1 tự bổ sung]`
- **Cách kiểm chứng:** Đã kiểm thử Edge ở 320, 375, 768, 920, 1024 và 1440 px; menu, chuyển mô hình H₂O/CO₂/O₂, đáp án đúng/sai, lọc không dấu, email, JSON rỗng/lỗi và thử lại.
- **Điều học được:** `[SV1 tự bổ sung]`

### SV2 – Đúc Phạm Minh (`pduc88368`)

- **Công cụ đã dùng:** OpenAI Codex / Codex (ghi nhận tại PR #1, #2, #7, #8, #9).
- **Prompt chính:**
  - TASK-02 (PR #2): *"Bổ sung các điểm thiếu của Task 2"*
  - TASK-03 (PR #8): *Hoàn thiện TASK-03, bổ sung bảng màu nguyên tố H/O/C/N và thư viện Figma*
  - TASK-05 (PR #1): *"Dựng 4 mockup giảng viên và đưa lên GitHub"*
  - TASK-07 (PR #7): *"Làm task tiếp theo theo thẻ Trello"*
  - TASK-08 (PR #9): *Làm và đồng bộ TASK-08*
- **Phần AI sinh:** Tài liệu bổ sung luồng dữ liệu, mockup S09–S12 (`.fig`, PNG, `prototype.html`), dữ liệu mẫu 63 bản ghi & `js/api.js`, khung bố cục responsive & điều hướng 4 vai trò.
- **Phần tự sửa:** `[SV2 tự bổ sung]`
- **Cách kiểm chứng:** Đối chiếu bảng màn hình/luồng với `db.json`; kiểm tra JSON Server trong bộ nhớ cho CRUD/lọc/lỗi 404/hủy/đồng thời; kiểm tra Chrome ở 320, 375, 768 và 1440 px; kiểm tra 52 lớp chữ tệp `.fig` dự phòng bằng OpenPencil.
- **Điều học được:** `[SV2 tự bổ sung]`

### SV3 – Nguyễn Đức An (`nguyenducan2007bg-rgb`)

- **Công cụ đã dùng:** Antigravity (Gemini) cho TASK-30; `[SV3 tự bổ sung công cụ đã dùng cho TASK-03, TASK-06]`.
- **Prompt chính:**
  - TASK-30: *Làm TASK-30 trên `se122-chemstudio--team03` (README hướng dẫn `json-server`, bảng kiểm kê, link Figma/Trello/video, khai báo AI từng SV, kiểm tra video OBS)*
  - TASK-03 / TASK-06 / các task khác: `[SV3 tự bổ sung]`
- **Phần AI sinh:** Tổng hợp `README.md` và `docs/ai-usage-report.md` từ trạng thái thực tế của 12 nhánh & 10 PR trên GitHub; lập checklist 23 video OBS theo chuẩn `SVx-yy-screen-name.mp4`.
- **Phần tự sửa:** `[SV3 tự bổ sung]`
- **Cách kiểm chứng:** Kiểm tra chéo 12 nhánh, 10 PR, kích thước tệp thực tế (phát hiện 12 tệp `design/mockups/sv3/*` đang rỗng 1 byte), quét phần mở rộng video trên toàn bộ nhánh và đối chiếu với `docs/screen-list.md`.
- **Điều học được:** `[SV3 tự bổ sung]`

---

## 3. Tính năng mock và thật

| Tính năng | Mock (giả lập) | Thật |
|---|---|---|
| Dữ liệu & API | JSON Server (`db.json` – khung rỗng trên `dev`, 63 bản ghi giả lập ở PR #7) | Giao tiếp HTTP thật qua `fetch()` (`window.api` ở PR #7) |
| Trang chủ (PR #6) | Dữ liệu tĩnh `assets/data/home.json`, lưu tên khóa học đăng ký trong `localStorage` | Lọc tiếng Việt không dấu, tương tác mô hình, câu hỏi phản hồi, kiểm tra hợp lệ email |
| Bố cục & điều hướng (PR #9) | Chuyển vai trò mô phỏng trong `pages/layout-demo.html` | CSS responsive 320–1440 px, header/sidebar/footer/breadcrumb |
| Xác thực & phân quyền | Chưa có backend xác thực (tài khoản demo cục bộ ở PR #7, logic TASK-26 chưa triển khai) | — |
| Tính năng AI trong sản phẩm (TASK-31, TASK-32) | Chưa triển khai (task tùy chọn) | — |

---

## 4. Checklist hoàn thiện TASK-30 trước khi nộp

- [x] `README.md` có hướng dẫn chạy `json-server`, kiểm tra API, lưu ý Live Server và xử lý sự cố.
- [x] `README.md` cập nhật bảng kiểm kê 23 màn hình và trạng thái PR thực tế.
- [x] `README.md` tổng hợp link GitHub, Trello, Figma (phần có sẵn) và ghi rõ chỗ còn thiếu.
- [x] `docs/ai-usage-report.md` gom đầy đủ các khai báo AI hiện có từ `dev` và 7 PR mở.
- [x] Đã kiểm tra video OBS theo quy tắc `SVx-yy-screen-name.mp4` trên toàn bộ 12 nhánh (**0/23 video**).
- [ ] SV1 bổ sung khai báo TASK-04, *Phần tự sửa*, *Điều học được*.
- [ ] SV2 bổ sung *Phần tự sửa*, *Điều học được*, link Figma trực tuyến cho TASK-05.
- [ ] SV3 bổ sung khai báo TASK-03 & TASK-06, *Phần tự sửa*, *Điều học được*, và sửa 12 tệp 1-byte trong `design/mockups/sv3/`.
- [ ] Cả nhóm gộp các PR đang mở (#1, #2, #5, #6, #7, #8, #9), hoàn thành các màn hình còn lại (S02–S23), và bổ sung đủ 23 video OBS.
