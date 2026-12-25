# 🧪 ChemStudio – Hệ thống hỗ trợ giảng dạy và học tập môn Hóa học

Bài tập lớn **BTL-05 · CSE122 – Phát triển ứng dụng Web cơ bản** · Nhóm 03

ChemStudio giúp giảng viên dựng học liệu Hóa học trực quan (mô hình phân tử, mô phỏng phản ứng, cân bằng phương trình) và giúp sinh viên học dễ hiểu, sinh động. Sản phẩm là **website frontend nhiều trang, nhiều vai trò**, sử dụng **mock API (JSON Server)**.

> **Trạng thái cập nhật (`docs/final` – TASK-30):** Tài liệu này tổng hợp hiện trạng từ nhánh `dev` (commit `2138ab5`) và đối chiếu 7 Pull Request đang mở tính đến **25/12/2026**. Các mục chưa có liên kết chính thức hoặc chưa có video OBS được đánh dấu rõ để nhóm bổ sung trước khi gộp `dev → main`.

## Mục lục

- [Thành viên & phân công](#thành-viên--phân-công)
- [Liên kết dự án](#liên-kết-dự-án)
- [Cấu trúc thư mục](#cấu-trúc-thư-mục)
- [Hướng dẫn chạy dự án (JSON Server)](#hướng-dẫn-chạy-dự-án-json-server)
- [Bảng kiểm kê màn hình (cập nhật)](#bảng-kiểm-kê-màn-hình-cập-nhật)
- [Kiểm tra video OBS (`SVx-yy-screen-name.mp4`)](#kiểm-tra-video-obs-svx-yy-screen-namemp4)
- [Tình trạng Pull Request](#tình-trạng-pull-request)
- [Quy tắc làm việc với Git](#quy-tắc-làm-việc-với-git)
- [Khai báo sử dụng AI](#khai-báo-sử-dụng-ai)

## Thành viên & phân công

| Mã | Thành viên | GitHub | Phụ trách chính | Trách nhiệm chéo |
|---|---|---|---|---|
| SV1 | Lã Anhduy | `la-anhduy` | Khách + Sinh viên (8 màn hình: S01–S08) | Giao diện dùng chung, responsive |
| SV2 | Đúc Phạm Minh | `pduc88368` | Giảng viên (4 màn hình: S09–S12) | JavaScript, dữ liệu, mock API; review PR |
| SV3 | Nguyễn Đức An | `nguyenducan2007bg-rgb` | Quản trị viên (S13–S15) + dùng chung & xác thực (S16–S23) | Nhất quán toàn dự án, kiểm thử, phát hành |

Tài liệu chi tiết: [docs/team-assignment.md](docs/team-assignment.md) · [docs/project-proposal.md](docs/project-proposal.md) · [docs/screen-list.md](docs/screen-list.md) · [docs/sitemap.md](docs/sitemap.md) · [docs/user-flows.md](docs/user-flows.md) · [docs/design-system.md](docs/design-system.md)

## Liên kết dự án

| Hạng mục | Liên kết | Trạng thái |
|---|---|---|
| GitHub Repository | https://github.com/pduc88368/se122-chemstudio--team03 | Hoạt động |
| Bảng công việc Trello | https://trello.com/b/ihLLrFIX | Hoạt động |
| Figma – Design System (TASK-03) | https://www.figma.com/design/DhQTm7bmYsMsuelvJCQWWL/ChemStudio?node-id=2-116 | Có ở PR #8 (`design/task-03-completion`) |
| Figma – Khách & Sinh viên (TASK-04, SV1) | https://www.figma.com/design/VnnNO4kCYEaryOn7X02Eap/ChemStudio---TASK-04-Mockups--SV1--Kh%C3%A1ch---Sinh-vi%C3%AAn-?node-id=32-5 | Đã có link ([design/mockups/sv1/README.md](design/mockups/sv1/README.md)) |
| Figma – Giảng viên (TASK-05, SV2) | _Chưa có link Figma trực tuyến_ (có tệp `.fig` & `prototype.html` ở PR #1) | Cần bổ sung link Figma |
| Figma – Quản trị & Dùng chung (TASK-06, SV3) | _Chưa có link Figma trực tuyến_ | Cần bổ sung link Figma & hoàn thiện tệp mockup |
| Bản demo (GitHub Pages) | _Cập nhật khi hoàn tất TASK-29_ | Chưa phát hành |
| Thư mục / Playlist video OBS | _Cập nhật link Drive/YouTube tại đây_ | **0/23 video** trên repo (xem bảng kiểm tra bên dưới) |

> Lưu ý: Tệp [design/figma-link.txt](design/figma-link.txt) trên nhánh `dev` hiện vẫn là placeholder `(dán link Figma của nhóm vào đây)`. Nhóm cần cập nhật đồng bộ sau khi merge PR #8 và bổ sung link TASK-05, TASK-06.

## Cấu trúc thư mục

```text
se122-chemstudio--team03/
├── README.md                 # Hướng dẫn chạy, bảng kiểm kê, link, kiểm tra video
├── package.json              # Script npm run api (json-server 0.17.4)
├── db.json                   # Dữ liệu mock API (JSON Server)
├── .github/
│   └── pull_request_template.md
├── docs/
│   ├── project-proposal.md   # Đề xuất dự án BTL-05
│   ├── team-assignment.md    # Phân công nhóm & task Trello
│   ├── screen-list.md        # Bảng kiểm kê chi tiết 23 màn hình
│   ├── sitemap.md            # Sơ đồ trang & ma trận phân quyền
│   ├── user-flows.md         # Luồng người dùng (Mermaid)
│   ├── design-system.md      # Hệ thống thiết kế dùng chung
│   └── ai-usage-report.md    # Báo cáo khai báo sử dụng AI (TASK-30)
├── design/
│   ├── figma-link.txt        # Tập hợp link Figma
│   └── mockups/
│       ├── sv1/              # Mockup Khách + Sinh viên (TASK-04)
│       ├── sv2/              # Mockup Giảng viên (PR #1 – TASK-05)
│       └── sv3/              # Mockup Admin + Dùng chung (TASK-06)
├── assets/
│   ├── data/                 # Dữ liệu tĩnh bổ sung (vd: home.json ở PR #6)
│   ├── icons/                # Biểu tượng
│   └── images/               # Hình ảnh
├── css/
│   ├── style.css             # CSS Variables & component dùng chung
│   └── responsive.css        # Responsive breakpoints
├── js/
│   ├── api.js                # Wrapper gọi mock API (bản đầy đủ ở PR #7)
│   ├── main.js               # Script khởi tạo chung
│   └── modules/              # Các module chức năng (phân tử, bảng tuần hoàn, ...)
├── pages/                    # Các trang HTML S02–S23
└── index.html                # Trang chủ S01 (PR #6 – TASK-11)
```

## Hướng dẫn chạy dự án (JSON Server)

### 1. Yêu cầu môi trường

- [Node.js](https://nodejs.org) phiên bản **18+** (đi kèm `npm`).
- [VS Code](https://code.visualstudio.com) kèm extension **Live Server** (hoặc bất kỳ HTTP server tĩnh nào, ví dụ `npx serve`).
- Trình duyệt hiện đại (Chrome / Edge / Firefox).

### 2. Cài đặt & khởi chạy Mock API

Mở terminal tại thư mục gốc của repository:

```bash
# 1. Cài đặt json-server (chỉ cần chạy lần đầu)
npm install

# 2. Khởi chạy mock API tại http://localhost:3000
npm run api
```

Script `api` trong `package.json` chạy lệnh:

```json
"api": "json-server --watch db.json --port 3000"
```

> Lưu ý: Repo khóa phiên bản `"json-server": "0.17.4"` để tương thích đầy đủ các cú pháp lọc/quan hệ cũ. Các thao tác `POST`, `PUT`, `PATCH`, `DELETE` sẽ ghi trực tiếp vào tệp `db.json`.

### 3. Kiểm tra nhanh API

Khi `npm run api` đang chạy, mở trình duyệt hoặc chạy `curl` để kiểm tra:

```bash
curl http://localhost:3000/lessons
curl http://localhost:3000/courses
curl http://localhost:3000/molecules
```

### 4. Mở giao diện Frontend

1. Giữ terminal chạy `npm run api` hoạt động song song.
2. Mở thư mục dự án trong VS Code → chuột phải vào `index.html` (hoặc trang trong `pages/`) → chọn **Open with Live Server**.
3. **Không mở trực tiếp bằng `file://`**, vì trình duyệt sẽ chặn các yêu cầu `fetch()` tới `db.json` / tệp JSON tĩnh (`assets/data/home.json`).

### 5. Trạng thái dữ liệu `db.json` & `js/api.js`

- **Trên nhánh `dev` hiện tại:** `db.json` mới có khung 13 nhóm rỗng (`users`, `courses`, `chapters`, `lessons`, `elements`, `molecules`, `assignments`, `exams`, `questions`, `attempts`, `notifications`, `balancerHistory`, `settings`).
- **Trên PR #7 (`feature/mock-api` – đang chờ duyệt):** bổ sung **63 bản ghi giả lập** (`users: 8`, `courses: 5`, `chapters: 5`, `lessons: 5`, `elements: 6`, `molecules: 5`, `assignments: 5`, `exams: 5`, `questions: 5`, `attempts: 7`, `notifications: 7`, `balancerHistory: 0`, `settings: object`) và wrapper `window.api` hỗ trợ `get`, `post`, `put`, `patch`, `delete`, sự kiện `api:loading` / `api:error`, tùy chọn `{ signal }`.
- **Tài khoản demo (sau khi merge PR #7):**

| Email | Vai trò | Mật khẩu mẫu |
|---|---|---|
| `demo1@example.test` | Admin | `Demo123!` |
| `demo2@example.test` | Giảng viên | `Demo123!` |
| `demo3@example.test` | Sinh viên | `Demo123!` |

> Chỉ dùng các tài khoản này cho dữ liệu giả lập cục bộ; JSON Server không có cơ chế xác thực/phân quyền phía server.

### 6. Xử lý sự cố thường gặp

| Lỗi | Cách khắc phục |
|---|---|
| `Port 3000 is already in use` | Tắt tiến trình cũ đang dùng cổng 3000, hoặc chạy `npx json-server --watch db.json --port 3001` và đặt `window.CHEM_API_URL = "http://localhost:3001"` trước khi nạp `js/api.js`. |
| `json-server` không được nhận diện | Chạy lại `npm install` tại thư mục gốc (nơi có `package.json`). |
| Không tải được JSON / lỗi CORS | Đảm bảo mở trang qua Live Server (`http://127.0.0.1:5500`), không mở bằng `file://`. |
| Đã ghi nhầm dữ liệu vào `db.json` | Khôi phục bằng `git checkout -- db.json` trước khi commit. |

## Bảng kiểm kê màn hình (cập nhật)

Tổng cộng **23 màn hình** (SV1: 8 · SV2: 4 · SV3: 11). Chi tiết thành phần, trạng thái bắt buộc và liên kết dữ liệu xem tại [docs/screen-list.md](docs/screen-list.md).

| Mã | Vai trò | Màn hình | Tệp HTML | CRUD | Phụ trách | Trello | Trạng thái hiện tại (25/12/2026) |
|---|---|---|---|---|---|---|---|
| S01 | Khách | Trang chủ | `index.html` | R | SV1 | [TASK-11](https://trello.com/c/t8kLKzA9) | 🟡 Có PR #6 đang mở (`feature/index`) |
| S02 | Khách | Danh sách khóa học | `pages/courses.html` | R/C | SV1 | TASK-12 | ⚪ Chưa có code trên repo |
| S03 | Khách | Thư viện phân tử | `pages/molecule-library.html` | R | SV1 | TASK-13 | ⚪ Chưa có code trên repo |
| S04 | Sinh viên | Học bài tương tác | `pages/lesson-view.html` | R/C/U\* | SV1 | TASK-14 | ⚪ Chưa có code trên repo |
| S05 | Sinh viên | Cân bằng phương trình | `pages/equation-balancer.html` | R/C/U | SV1 | TASK-15 | ⚪ Chưa có code trên repo |
| S06 | Sinh viên | Làm bài tập | `pages/practice.html` | R/C | SV1 | TASK-16 | ⚪ Chưa có code trên repo |
| S07 | Sinh viên | Làm đề kiểm tra | `pages/exam-taking.html` | R/C | SV1 | TASK-17 | ⚪ Chưa có code trên repo |
| S08 | Sinh viên | Bảng điểm & tiến độ | `pages/my-progress.html` | R | SV1 | TASK-18 | ⚪ Chưa có code trên repo |
| S09 | Giảng viên | Soạn bài giảng | `pages/lesson-editor.html` | C/R/U/D | SV2 | TASK-19 | ⚪ Chưa có code (có mockup tại PR #1) |
| S10 | Giảng viên | Thiết kế phân tử | `pages/molecule-editor.html` | C/R/U/D | SV2 | TASK-20 | ⚪ Chưa có code (có mockup tại PR #1) |
| S11 | Giảng viên | Quản lý bài & chấm | `pages/assignment-manager.html` | C/R/U | SV2 | TASK-21 | ⚪ Chưa có code (có mockup tại PR #1) |
| S12 | Giảng viên | Thống kê lớp học | `pages/class-stats.html` | R | SV2 | TASK-22 | ⚪ Chưa có code (có mockup tại PR #1) |
| S13 | Quản trị viên | Quản lý tài khoản | `pages/admin-users.html` | C/R/U/D | SV3 | TASK-23 | ⚪ Chưa có code (mockup `sv3/` đang rỗng 1 byte) |
| S14 | Quản trị viên | Quản lý chương | `pages/admin-topics.html` | C/R/U/D | SV3 | TASK-24 | ⚪ Chưa có code (mockup `sv3/` đang rỗng 1 byte) |
| S15 | Quản trị viên | Bảng điều khiển admin | `pages/admin-dashboard.html` | R/U | SV3 | TASK-25 | ⚪ Chưa có code (mockup `sv3/` đang rỗng 1 byte) |
| S16 | Dùng chung | Đăng nhập | `pages/login.html` | R | SV3 | TASK-26 | ⚪ Chưa có code (mockup `sv3/` đang rỗng 1 byte) |
| S17 | Dùng chung | Đăng ký | `pages/register.html` | C | SV3 | TASK-26 | ⚪ Chưa có code (mockup `sv3/` đang rỗng 1 byte) |
| S18 | Dùng chung | Quên mật khẩu | `pages/forgot-password.html` | C | SV3 | TASK-26 | ⚪ Chưa có code (mockup `sv3/` đang rỗng 1 byte) |
| S19 | Dùng chung | 403 Không có quyền | `pages/403.html` | – | SV3 | TASK-26 | ⚪ Chưa có code (mockup `sv3/` đang rỗng 1 byte) |
| S20 | Dùng chung | Hồ sơ cá nhân | `pages/profile.html` | R/U | SV3 | TASK-27 | ⚪ Chưa có code (mockup `sv3/` đang rỗng 1 byte) |
| S21 | Dùng chung | Cài đặt | `pages/settings.html` | R/U | SV3 | TASK-27 | ⚪ Chưa có code (mockup `sv3/` đang rỗng 1 byte) |
| S22 | Dùng chung | Thông báo | `pages/notifications.html` | R/U | SV3 | TASK-27 | ⚪ Chưa có code (mockup `sv3/` đang rỗng 1 byte) |
| S23 | Dùng chung | 404 Không tìm thấy trang | `pages/404.html` | – | SV3 | TASK-27 | ⚪ Chưa có code (mockup `sv3/` đang rỗng 1 byte) |

> \* Ghi chú S04: trên `dev` ghi `R/U`; PR #2 (`docs/task-02-screen-flows`) đề xuất cập nhật thành `R/C/U` vì tạo bản ghi `lessonProgress` mới khi bấm **Đã học**.  
> **Cảnh báo:** Trên nhánh `dev`, 12 tệp trong `design/mockups/sv3/` (`mockups.css` và 11 tệp `.html`) hiện chỉ có kích thước **1 byte** (rỗng). SV3 cần kiểm tra và đẩy lại nội dung thực tế.

## Kiểm tra video OBS (`SVx-yy-screen-name.mp4`)

Quy tắc đặt tên bắt buộc: **`SVx-yy-screen-name.mp4`**, trong đó:

- `SVx`: mã sinh viên phụ trách (`SV1`, `SV2`, `SV3`).
- `yy`: số thứ tự màn hình 2 chữ số (`01` → `23`, khớp `S01` → `S23`).
- `screen-name`: tên tệp màn hình viết thường, nối bằng dấu gạch ngang (`kebab-case`).

**Kết quả kiểm tra toàn bộ 12 nhánh trên GitHub (ngày 25/12/2026): `0 / 23` video OBS.** Không có tệp `.mp4`, `.mov`, `.mkv`, `.webm`, `.avi` nào được commit vào repository (nếu nhóm lưu video trên Google Drive / YouTube thì cần dán link vào cột **Link video** bên dưới).

| Mã | Phụ trách | Tên tệp chuẩn | Trello | Có trên repo? | Link video |
|---|---|---|---|---|---|
| S01 | SV1 | `SV1-01-index.mp4` | TASK-11 | ❌ Chưa | _cập nhật_ |
| S02 | SV1 | `SV1-02-courses.mp4` | TASK-12 | ❌ Chưa | _cập nhật_ |
| S03 | SV1 | `SV1-03-molecule-library.mp4` | TASK-13 | ❌ Chưa | _cập nhật_ |
| S04 | SV1 | `SV1-04-lesson-view.mp4` | TASK-14 | ❌ Chưa | _cập nhật_ |
| S05 | SV1 | `SV1-05-equation-balancer.mp4` | TASK-15 | ❌ Chưa | _cập nhật_ |
| S06 | SV1 | `SV1-06-practice.mp4` | TASK-16 | ❌ Chưa | _cập nhật_ |
| S07 | SV1 | `SV1-07-exam-taking.mp4` | TASK-17 | ❌ Chưa | _cập nhật_ |
| S08 | SV1 | `SV1-08-my-progress.mp4` | TASK-18 | ❌ Chưa | _cập nhật_ |
| S09 | SV2 | `SV2-09-lesson-editor.mp4` | TASK-19 | ❌ Chưa | _cập nhật_ |
| S10 | SV2 | `SV2-10-molecule-editor.mp4` | TASK-20 | ❌ Chưa | _cập nhật_ |
| S11 | SV2 | `SV2-11-assignment-manager.mp4` | TASK-21 | ❌ Chưa | _cập nhật_ |
| S12 | SV2 | `SV2-12-class-stats.mp4` | TASK-22 | ❌ Chưa | _cập nhật_ |
| S13 | SV3 | `SV3-13-admin-users.mp4` | TASK-23 | ❌ Chưa | _cập nhật_ |
| S14 | SV3 | `SV3-14-admin-topics.mp4` | TASK-24 | ❌ Chưa | _cập nhật_ |
| S15 | SV3 | `SV3-15-admin-dashboard.mp4` | TASK-25 | ❌ Chưa | _cập nhật_ |
| S16 | SV3 | `SV3-16-login.mp4` | TASK-26 | ❌ Chưa | _cập nhật_ |
| S17 | SV3 | `SV3-17-register.mp4` | TASK-26 | ❌ Chưa | _cập nhật_ |
| S18 | SV3 | `SV3-18-forgot-password.mp4` | TASK-26 | ❌ Chưa | _cập nhật_ |
| S19 | SV3 | `SV3-19-403.mp4` | TASK-26 | ❌ Chưa | _cập nhật_ |
| S20 | SV3 | `SV3-20-profile.mp4` | TASK-27 | ❌ Chưa | _cập nhật_ |
| S21 | SV3 | `SV3-21-settings.mp4` | TASK-27 | ❌ Chưa | _cập nhật_ |
| S22 | SV3 | `SV3-22-notifications.mp4` | TASK-27 | ❌ Chưa | _cập nhật_ |
| S23 | SV3 | `SV3-23-404.mp4` | TASK-27 | ❌ Chưa | _cập nhật_ |

**Tổng hợp tiến độ video OBS:** SV1: `0/8` · SV2: `0/4` · SV3: `0/11` · **Cả nhóm: `0/23`**.

> Mẹo nộp video: Nếu dung lượng video lớn, không nên commit trực tiếp tệp `.mp4` nặng vào Git; hãy tải lên Google Drive / YouTube (quyền xem công khai/bất kỳ ai có link) giữ đúng tên tệp `SVx-yy-screen-name.mp4` và dán liên kết vào bảng trên.

## Tình trạng Pull Request

| PR | Nhánh nguồn → đích | Tác giả | Nội dung | Trạng thái |
|---|---|---|---|---|
| #1 | `design/sv2-mockups` → `dev` | `pduc88368` | TASK-05: Mockup 4 màn hình giảng viên (`.fig`, PNG, prototype) | Open (Draft) |
| #2 | `docs/task-02-screen-flows` → `dev` | `pduc88368` | TASK-02: Hoàn thiện bảng màn hình & luồng người dùng | Open |
| #3 | `design/design-system` → `dev` | `nguyenducan2007bg-rgb` | TASK-03: Design System | Merged |
| #4 | `dev` → `main` | `nguyenducan2007bg-rgb` | Đồng bộ `dev` vào `main` | Merged |
| #5 | `design/sv1-mockups` → `dev` | `la-anhduy` | TASK-04: Wireframe & mockup 8 màn hình Khách + Sinh viên (SVG) | Open |
| #6 | `feature/index` → `dev` | `la-anhduy` | TASK-11: Trang chủ `index.html` và bài học mẫu | Open |
| #7 | `feature/mock-api` → `dev` | `pduc88368` | TASK-07: Dữ liệu mẫu (63 bản ghi) & `js/api.js` | Open |
| #8 | `design/task-03-completion` → `dev` | `pduc88368` | TASK-03: Bổ sung bảng màu nguyên tố & thư viện Figma | Open |
| #9 | `feature/layout-nav` → `dev` | `pduc88368` | TASK-08: Bố cục responsive & điều hướng 4 vai trò | Open |
| #10 | `design/sv3-mockups` → `dev` | `nguyenducan2007bg-rgb` | TASK-06: Mockup Admin & User (lưu ý: các tệp HTML/CSS hiện 1 byte) | Merged |

## Quy tắc làm việc với Git

### Nhánh

| Nhánh | Mục đích |
|---|---|
| `main` | Bản ổn định để nộp / phát hành. **Không commit trực tiếp.** |
| `dev` | Nơi gộp code của cả nhóm để chạy thử. **Không commit trực tiếp.** |
| `feature/<tên>` | Mỗi task một nhánh, tạo từ `dev`. Tên nhánh lấy theo ô "Nhánh" trên thẻ Trello. Ví dụ: `feature/lesson-editor` |

Các tiền tố nhánh khác: `fix/` (sửa lỗi), `docs/` (tài liệu), `design/` (mockup), `chore/` (cấu hình), `release/` (phát hành).

### Quy trình cho mỗi task

```text
task → branch → code → commit → push → PR → review → merge dev → test → merge main
```

1. **Task:** nhận thẻ trên Trello, kéo sang **ĐANG LÀM**.
2. **Branch:** tạo nhánh từ `dev` mới nhất:
   ```bash
   git checkout dev
   git pull
   git checkout -b docs/final
   ```
3. **Commit:** commit từng phần nhỏ, có ý nghĩa (xem quy tắc bên dưới).
4. **Push + PR:**
   ```bash
   git push -u origin docs/final
   ```
   Mở Pull Request **vào `dev`** trên GitHub, điền mẫu PR, dán link PR vào thẻ Trello và kéo thẻ sang **CHỜ DUYỆT**.
5. **Review:** SV2 review PR của SV1 và SV3; SV3 review PR của SV2. Người review chạy thử trước khi duyệt.
6. **Merge dev:** duyệt xong thì merge vào `dev`, xóa nhánh feature, kéo thẻ sang **HOÀN THÀNH**.
7. **Merge main:** khi `dev` đã đủ chức năng và qua kiểm thử (TASK-29), mở PR `dev → main`.

### Quy tắc commit (Conventional Commit)

Cú pháp: `<loại>: <mô tả ngắn, viết thường, nói rõ làm gì>`

| Loại | Dùng khi | Ví dụ |
|---|---|---|
| `feat` | Thêm chức năng mới | `feat: thêm form tạo bài giảng trong lesson-editor` |
| `fix` | Sửa lỗi | `fix: sửa lỗi không lưu hệ số khi cân bằng phương trình` |
| `style` | Chỉ sửa giao diện / CSS | `style: chỉnh khoảng cách card trên mobile` |
| `refactor` | Viết lại code, không đổi chức năng | `refactor: tách hàm vẽ phân tử ra molecule.js` |
| `docs` | Sửa tài liệu | `docs: cập nhật bảng kiểm kê màn hình` |
| `chore` | Cấu hình, công cụ | `chore: thêm script chạy json-server` |

**Không chấp nhận:** `update`, `done`, `final`, `fix code`, `abc`… và không spam nhiều commit vô nghĩa liên tiếp.

## Khai báo sử dụng AI

Mỗi thành viên khai báo đầy đủ công cụ, prompt chính, phần AI sinh, phần tự chỉnh sửa, cách kiểm chứng và điều học được tại [docs/ai-usage-report.md](docs/ai-usage-report.md).
