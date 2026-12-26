# 🧪 ChemStudio – Hệ thống hỗ trợ giảng dạy và học tập môn Hóa học

Bài tập lớn **BTL-05 · CSE122 – Phát triển ứng dụng Web cơ bản** · Nhóm 03

ChemStudio giúp giảng viên dựng học liệu Hóa học trực quan (mô hình phân tử, mô phỏng phản ứng, cân bằng phương trình) và giúp sinh viên học dễ hiểu, sinh động. Sản phẩm là **website frontend nhiều trang, nhiều vai trò**, dữ liệu qua **mock API (JSON Server)**.

## Thành viên & phân công

| Mã | Thành viên | Phụ trách | Trách nhiệm chéo |
|---|---|---|---|
| SV1 | Lã Anhduy | Khách + Sinh viên (8 màn hình) | Giao diện dùng chung, responsive |
| SV2 | Đúc Phạm Minh | Giảng viên (4 màn hình) | JavaScript, dữ liệu, mock API; review PR |
| SV3 | Nguyễn Đức An | Quản trị viên (3 màn hình) + bố cục, điều hướng, xác thực | Nhất quán toàn dự án, kiểm thử, phát hành |

Chi tiết: [docs/team-assignment.md](docs/team-assignment.md) · Bảng kiểm kê màn hình: [docs/screen-list.md](docs/screen-list.md) · Sơ đồ trang: [docs/sitemap.md](docs/sitemap.md) · Luồng người dùng: [docs/user-flows.md](docs/user-flows.md)

## Liên kết

- Bảng công việc Trello: https://trello.com/b/ihLLrFIX
- Figma: xem [design/figma-link.txt](design/figma-link.txt)
- Bản demo (GitHub Pages): _cập nhật khi phát hành_

## Cấu trúc thư mục

```
se122-chemstudio--team03/
├── README.md
├── index.html            # Trang chủ (SV1 – TASK-11)
├── db.json               # Dữ liệu mock API (JSON Server)
├── package.json          # Script chạy mock API
├── docs/                 # project-proposal, screen-list, sitemap, user-flows, team-assignment, ai-usage-report
├── design/               # figma-link.txt, mockups/
├── pages/                # Các trang HTML còn lại
├── assets/               # images/, icons/, data/
├── css/                  # style.css, responsive.css
└── js/                   # main.js, api.js, modules/
```

## Chạy dự án

Yêu cầu: [Node.js](https://nodejs.org) 18+ và VS Code (extension **Live Server**).

```bash
npm install        # cài json-server (chỉ cần lần đầu)
npm run api        # chạy mock API tại http://localhost:3000
```

Sau đó mở `index.html` bằng Live Server.

### Trang chủ TASK-11

Mở [index.html](index.html) bằng Live Server từ thư mục gốc. Trang đọc [dữ liệu mẫu](assets/data/home.json) qua HTTP, độc lập với JSON Server. Mở trực tiếp bằng file:// có thể khiến trình duyệt chặn tải JSON.

- Chọn H₂O, CO₂ hoặc O₂ để xem cấu trúc. Mở bài học thử, chọn đáp án và đọc phản hồi.
- Tìm “huu co” để lọc không dấu. Tìm “xyz” rồi xóa bộ lọc để kiểm tra trạng thái rỗng. Nếu tải dữ liệu thất bại, chọn **Thử lại**.
- Mở đề cương và chọn **Đăng ký học**. Biểu mẫu kiểm tra email và chỉ lưu tên khóa trong localStorage. Chức năng tạo tài khoản thuộc TASK-26.
- [Thẻ Trello](https://trello.com/c/t8kLKzA9) · [Thiết kế](https://www.figma.com/design/VnnNO4kCYEaryOn7X02Eap?node-id=32-5)

### Danh sách khóa học TASK-12

Chạy npm run api rồi mở [Danh sách khóa học](pages/courses.html) bằng Live Server. Thử tìm “huu co”, chọn học kỳ và mở đề cương. Dữ liệu lấy từ courses và chapters. Khi thiếu semester, 5 khóa mẫu dùng học kỳ minh họa (1, 2, 5 thuộc kỳ 1, còn lại kỳ 2).

Trên localhost, [thử vai trò sinh viên mẫu](pages/courses.html?demo=student) với ID 3. Đánh dấu xác nhận rồi đăng ký. JSON Server ghi vào enrollments trong db.json. Tải lại để kiểm tra nút Vào học. Dùng bản sao dữ liệu khi thử, không commit dữ liệu thử nghiệm.

Tích hợp TASK-26 bằng cách cung cấp window.ChemSession gồm user (id, role, status) và logout trước courses.js. Khách đến login.html hoặc register.html, sinh viên đã đăng ký đến lesson-view.html?courseId=… (TASK-14). Các trang đích và xác thực do task riêng triển khai. JSON Server chỉ dùng để mô phỏng, chưa đảm bảo phân quyền hoặc tính duy nhất giữa các thiết bị.

[Thẻ TASK-12](https://trello.com/c/1yiNMQvf) · [Mockup S02](design/mockups/sv1/task-04.svg)

## Quy tắc làm việc với Git

### Nhánh

| Nhánh | Mục đích |
|---|---|
| `main` | Bản ổn định để nộp / phát hành. **Không commit trực tiếp.** |
| `dev` | Nơi gộp code của cả nhóm để chạy thử. **Không commit trực tiếp.** |
| `feature/<tên>` | Mỗi task một nhánh, tạo từ `dev`. Tên nhánh lấy theo ô "Nhánh" trên thẻ Trello. Ví dụ: `feature/lesson-editor` |

Các tiền tố nhánh khác: `fix/` (sửa lỗi), `docs/` (tài liệu), `design/` (mockup), `chore/` (cấu hình), `release/` (phát hành).

### Quy trình cho mỗi task

```
task → branch → code → commit → push → PR → review → merge dev → test → merge main
```

1. **Task:** nhận thẻ trên Trello, kéo sang **ĐANG LÀM**.
2. **Branch:** tạo nhánh từ `dev` mới nhất:
   ```bash
   git checkout dev
   git pull
   git checkout -b feature/lesson-editor
   ```
3. **Commit:** commit từng phần nhỏ, có ý nghĩa (xem quy tắc bên dưới).
4. **Push + PR:**
   ```bash
   git push -u origin feature/lesson-editor
   ```
   Mở Pull Request **vào `dev`** trên GitHub, điền mẫu PR, dán link PR vào thẻ Trello và kéo thẻ sang **CHỜ DUYỆT**.
5. **Review:** SV2 review PR của SV1 và SV3; SV3 review PR của SV2. Người review chạy thử trước khi duyệt.
6. **Merge dev:** duyệt xong thì merge vào `dev`, xóa nhánh feature, kéo thẻ sang **HOÀN THÀNH**.
7. **Merge main:** khi `dev` đã đủ chức năng và qua kiểm thử (TASK-29), mở PR `dev → main`.

Trước khi mở PR, cập nhật nhánh với `dev` để tránh xung đột:

```bash
git checkout dev
git pull
git checkout feature/lesson-editor
git merge dev
```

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

Mỗi thành viên ghi lại việc dùng AI trong [docs/ai-usage-report.md](docs/ai-usage-report.md).

## API dùng chung (TASK-07)

Sau khi chạy `npm run api`, nạp `js/api.js` trước script của trang.
Nếu cần đổi máy chủ, đặt `window.CHEM_API_URL` trước khi nạp.
Ví dụ trong thư mục `pages/`

```html
<p id="status" role="status"></p>
<script src="../js/api.js"></script>
<script type="module">
  const status = document.querySelector("#status");
  window.addEventListener("api:loading", ({ detail }) => {
    status.setAttribute("aria-busy", String(detail.loading));
    if (detail.loading) status.textContent = "Đang tải…";
  });
  try {
    const lessons = await window.api.get("lessons?chapterId=1");
    status.textContent = lessons.length ? lessons[0].title : "Chưa có bài giảng";
  } catch (error) {
    status.textContent = error.status ? error.message : "Kiểm tra kết nối đến API";
  }
</script>
```

- `api.post("lessons", data)` tạo mới. Dùng `api.put("lessons/1", data)` để thay toàn bộ hoặc `api.patch("lessons/1", changes)` để sửa một phần. `api.delete("lessons/1")` xóa bản ghi. Các thao tác ghi làm thay đổi trực tiếp `db.json`.
- Mỗi hàm trả về Promise, nhận thêm tùy chọn cuối `{ signal }` để hủy. Sự kiện `api:loading` kết thúc khi mọi yêu cầu đã xong. `api:error` chứa `detail.error`, `method` và `path`, bỏ qua thao tác hủy.
- ID dạng số. `correctIndex` và `optionIndex` tính từ 0. Điểm theo thang 10, `null` khi chờ chấm.
- Tài khoản thử gồm `demo1@example.test` (admin), `demo2@example.test` (teacher), `demo3@example.test` (student), mật khẩu mẫu `Demo123!`. Chỉ dùng dữ liệu giả trên máy cá nhân vì JSON Server không kiểm soát quyền truy cập.
