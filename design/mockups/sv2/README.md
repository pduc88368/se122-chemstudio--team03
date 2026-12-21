# TASK-05 · Mockup giảng viên

[**Tải tệp Figma**](./ChemStudio-TASK-05.fig) · [**Xem các trạng thái**](./preview/states.png) · [Thẻ Trello](https://trello.com/c/p2Y3GMEo/17) · [Bảng màn hình của nhóm](https://github.com/pduc88368/se122-chemstudio--team03/blob/docs/screen-inventory/docs/screen-list.md)

Bộ thiết kế của SV2 gồm bốn màn hình S09–S12. S11 có hai bố cục riêng cho việc tạo đề và chấm bài. Mỗi bố cục có một khung máy tính 1440 × 900 và một khung điện thoại 375 × 812.

| Màn hình | Máy tính | Điện thoại |
| --- | --- | --- |
| S09 · Soạn bài giảng | [Xem bài giảng](preview/S09.png) | [Soạn bài](preview/S09-mobile.png) |
| S10 · Thiết kế phân tử | [Vẽ mô hình](preview/S10.png) | [Chọn liên kết](preview/S10-mobile.png) |
| S11 · Quản lý bài và chấm điểm | [Tạo đề](preview/S11-create.png) · [Chấm bài](preview/S11.png) | [Tạo đề](preview/S11-create-mobile.png) · [Chấm bài](preview/S11-mobile.png) |
| S12 · Thống kê lớp học | [Xem chi tiết](preview/S12.png) | [Xem tổng quan](preview/S12-mobile.png) |

## Giao diện theo TASK-03

Mỗi chế độ sáng và tối gồm 5 khung máy tính, 5 khung điện thoại và 1 bảng trạng thái. Trong prototype, chọn **Chế độ tối** hoặc **Chế độ sáng** để đổi giao diện. [Xem ảnh S10 nền tối](preview/S10-dark.png).

Mockup tham chiếu [CSS của SV3 tại d49adc7](https://github.com/pduc88368/se122-chemstudio--team03/blob/d49adc7/style.css) với khung nội dung máy tính rộng 1200 px, phông Inter, nút chính xanh lam, bảng màu nguyên tố và nhãn trạng thái. Bản tối dùng chữ sáng hơn cho các nhãn để dễ đọc. Thanh điều khiển HTML nạp `css/style.css` của dự án và có kiểu dự phòng. Các khung là ảnh xuất sẵn nên cần xuất lại khi thiết kế thay đổi.

## Xem và chỉnh sửa

- Trong Figma, dùng **Import** để mở tệp `ChemStudio-TASK-05.fig`. Các lớp chữ, khung và nút có thể chỉnh riêng. Mô hình phân tử và biểu tượng dùng ảnh. File được xuất bằng OpenPencil và chưa được mở thử trong Figma.
- Để xem luồng bằng trình duyệt, mở [prototype.html](prototype.html) sau khi tải thư mục này về máy. Đặt thư mục `preview` cạnh tệp HTML. Chọn **Hiện vùng bấm** để xem các liên kết và dùng nút đổi thiết bị để xem bản điện thoại.
- Các tên, mã sinh viên và điểm số đều là dữ liệu minh họa. Prototype mô phỏng việc chuyển màn hình. Các thao tác lưu, giao đề và chấm điểm chưa ghi dữ liệu.

## Hai luồng chính

1. **Dựng học liệu** — Chọn **Tạo mô hình** trong bài giảng S09. Tại S10, xem cấu trúc H₂O rồi chọn **Lưu và chèn vào bài** để trở về S09.
2. **Giao và chấm bài** — Trong S11, chọn **Tạo đề mới**, xem câu hỏi, lớp và thời gian, rồi chọn **Giao cho lớp**. Chuyển sang **Thống kê** để xem kết quả của 28 bài đã chấm trong số 32 bài nộp. Bốn bài còn lại đang chờ chấm.

## Xem nhanh

### S09 · Soạn bài giảng

![Soạn bài giảng và nhúng mô hình phân tử nước](preview/S09.png)

### S10 · Thiết kế phân tử

![Mô hình nước, bảng nguyên tố và thuộc tính](preview/S10.png)

### S11 · Quản lý bài và chấm điểm

![Tạo đề kiểm tra và giao cho lớp](preview/S11-create.png)

![Chọn bài nộp, nhập điểm và nhận xét](preview/S11.png)

### S12 · Thống kê lớp học

![Phân bố điểm, độ khó và sinh viên cần hỗ trợ](preview/S12.png)

### Trạng thái giao diện

![Các trạng thái hiển thị theo màn hình](preview/states.png)

Phông chữ [Inter](https://rsms.me/inter/) · Biểu tượng [Lucide](https://lucide.dev/) theo [giấy phép đi kèm](LICENSE-Lucide.txt).
