# Hệ thống thiết kế ChemStudio

Tài liệu quy định các tiêu chuẩn thiết kế giao diện dùng chung cho dự án ChemStudio, bao gồm màu sắc, kiểu chữ, khoảng cách, thành phần giao diện và các trạng thái hiển thị.

## 1. Hệ thống màu sắc

Các biến CSS được sử dụng để quản lý màu sắc thống nhất trong toàn bộ dự án.

| Tên biến CSS | Mục đích sử dụng |
|---|---|
| `--color-primary` | Màu chủ đạo, sử dụng cho các thao tác chính |
| `--color-success` | Màu biểu thị trạng thái thành công |
| `--color-warning` | Màu biểu thị trạng thái cảnh báo |
| `--color-danger` | Màu biểu thị trạng thái lỗi |
| `--color-bg` | Màu nền chính của trang |
| `--color-surface` | Màu nền của thẻ nội dung và các khu vực chứa thông tin |
| `--color-text` | Màu chữ chính |
| `--color-muted` | Màu chữ phụ, dùng cho nội dung ít nổi bật |

## 2. Quy chuẩn kiểu chữ

Sử dụng phông chữ Arial để đảm bảo khả năng hiển thị thống nhất trên các trình duyệt và thiết bị.

| Kích thước | Giá trị | Mục đích |
|---|---|---|
| Nhỏ | 14px | Chú thích, nội dung phụ |
| Trung bình | 16px | Nội dung văn bản thông thường |
| Lớn | 20px | Tiêu đề và nội dung cần nhấn mạnh |

**Phông chữ mặc định:**

`Arial, sans-serif`

## 3. Quy chuẩn khoảng cách

Sử dụng hệ thống khoảng cách thống nhất để đảm bảo bố cục giao diện cân đối, dễ nhìn và đồng nhất.

| Tên khoảng cách | Giá trị |
|---|---|
| `space-1` | 4px |
| `space-2` | 8px |
| `space-3` | 12px |
| `space-4` | 16px |
| `space-5` | 24px |
| `space-6` | 32px |

Các giá trị trên được sử dụng cho khoảng cách giữa các thành phần, lề trong và lề ngoài của giao diện.

## 4. Các thành phần giao diện dùng chung

Dự án sử dụng các thành phần giao diện có thể tái sử dụng nhằm giảm trùng lặp mã nguồn và đảm bảo tính nhất quán.

| Thành phần | Tên lớp CSS | Chức năng |
|---|---|---|
| Nút bấm (Button) | `.btn` | Thực hiện các thao tác và chức năng |
| Thẻ nội dung (Card) | `.card` | Hiển thị thông tin theo từng khối |
| Biểu mẫu (Form) | `.form-control` | Quản lý các trường nhập liệu |
| Nhãn trạng thái (Badge) | `.badge` | Hiển thị trạng thái hoặc phân loại thông tin |
| Bảng dữ liệu (Table) | `.table` | Trình bày dữ liệu theo hàng và cột |
| Thông báo (Toast) | `.toast` | Hiển thị thông báo kết quả thao tác |

## 5. Chế độ giao diện sáng và tối

Hệ thống hỗ trợ hai chế độ hiển thị nhằm nâng cao trải nghiệm sử dụng.

- **Chế độ sáng (Light Mode):** Là chế độ giao diện mặc định.
- **Chế độ tối (Dark Mode):** Được kích hoạt thông qua thuộc tính `data-theme="dark"`.

Cách nhận diện chế độ tối trong CSS:

`[data-theme="dark"]`

Các thành phần giao diện cần đảm bảo khả năng hiển thị phù hợp với màu nền, màu chữ và màu sắc tương ứng của từng chế độ.

## 6. Các trạng thái hiển thị dùng chung

Hệ thống quy định các trạng thái hiển thị để đảm bảo giao diện phản hồi thống nhất trong quá trình sử dụng.

| Trạng thái | Tên lớp CSS | Ý nghĩa |
|---|---|---|
| Đang tải (Loading) | `.loading` | Hiển thị khi hệ thống đang xử lý hoặc tải dữ liệu |
| Trống (Empty) | `.empty-state` | Hiển thị khi không có dữ liệu để trình bày |
| Lỗi (Error) | `.error-message` | Hiển thị thông báo khi xảy ra lỗi |

## 7. Nguyên tắc sử dụng

- Sử dụng các biến CSS chung thay vì khai báo màu sắc tùy ý tại từng thành phần.
- Tuân thủ quy chuẩn kiểu chữ và khoảng cách đã thiết lập.
- Ưu tiên tái sử dụng các thành phần giao diện có sẵn.
- Đảm bảo các thành phần hoạt động phù hợp trong cả chế độ sáng và tối.
- Sử dụng thống nhất các trạng thái Loading, Empty và Error.
- Khi bổ sung hoặc thay đổi thành phần thiết kế, cần cập nhật tài liệu để đảm bảo tính đồng bộ trong toàn bộ dự án.

---

**Mục đích:** Xây dựng hệ thống giao diện thống nhất, dễ bảo trì, dễ mở rộng và đảm bảo trải nghiệm người dùng nhất quán cho dự án ChemStudio.

## 8. Ký hiệu nguyên tố

[Bảng mẫu giao diện sáng và tối](../design/task-03.svg) có thể nhập vào Figma. Kéo tệp SVG vào trang thiết kế và dùng các biến dưới đây khi dựng mô hình SVG hoặc Canvas.

| Nguyên tố | Biến CSS | Màu nền | Màu chữ |
|---|---|---|---|
| Hiđro (H) | --atom-h | #ffffff | #1e293b |
| Oxi (O) | --atom-o | #dc2626 | #ffffff |
| Cacbon (C) | --atom-c | #475569 | #ffffff |
| Nitơ (N) | --atom-n | #2563eb | #ffffff |

Luôn hiện ký hiệu nguyên tố. Dùng viền #64748b cho H trên nền sáng. Khi tải, báo trạng thái bằng role="status". Khi rỗng, cho phép tạo mới hoặc xóa bộ lọc. Khi lỗi, giữ dữ liệu đã nhập, thông báo bằng role="alert" và cho phép thử lại. Màu lỗi trên nền tối là #fca5a5.

## 9. Tệp thiết kế

[Mở thư viện TASK-03 trên Figma](https://www.figma.com/design/DhQTm7bmYsMsuelvJCQWWL/ChemStudio?node-id=2-116) · [Tệp .fig dự phòng](../design/ChemStudio-TASK-03.fig)

Figma trực tuyến dùng Inter vì môi trường tạo tệp không cung cấp Arial. CSS và bản dự phòng dùng Arial. Khi chuyển sang HTML, kiểm tra ngắt dòng ở 14, 16 và 20 px. Tệp trực tuyến chứa các biến và thành phần dùng lại. Tệp dự phòng do OpenPencil xuất từ SVG, giữ các lớp chữ và hình để chỉnh sửa riêng.

Ví dụ dùng màu nguyên tố trong SVG nội tuyến

```html
<svg viewBox="0 0 64 64" width="64" height="64" role="img" aria-label="Nguyên tử oxi">
  <circle cx="32" cy="32" r="30" fill="var(--atom-o)" />
  <text x="32" y="39" text-anchor="middle" fill="white" font-size="20">O</text>
</svg>
```
