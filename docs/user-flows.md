# Luồng người dùng (User Flows)

Mỗi luồng mô tả một nhiệm vụ trọn vẹn của một vai trò, đi qua những màn hình nào và rẽ nhánh ra sao. Mã S01…S23 khớp với [bảng kiểm kê màn hình](screen-list.md).

Theo hành trình tổng quát của đề: **Khám phá / đăng nhập → Nghiệp vụ chính → Xem trạng thái / phản hồi → Duyệt / xử lý → Hoàn tất.**

## L1. Khách khám phá và đăng ký tài khoản

```mermaid
flowchart LR
    A([Khách vào S01 Trang chủ]) --> B[Xem S02 Khóa học<br/>hoặc S03 Thư viện phân tử]
    B --> C{Muốn học?}
    C -- Không --> B
    C -- Có --> D[S17 Đăng ký]
    D --> E{Dữ liệu hợp lệ?}
    E -- Không --> D
    E -- Có --> F[Tài khoản: Đang chờ duyệt]
    F --> G[Admin duyệt ở S13<br/>xem luồng L5]
    G --> H{Kết quả}
    H -- Duyệt --> I[S16 Đăng nhập] --> J([Vào trang chính theo vai trò])
    H -- Từ chối --> K([Thông báo: Bị từ chối])
```

### Đăng ký khóa học tại S02

S17 tạo tài khoản. Sau khi tài khoản được duyệt, sinh viên đăng nhập ở S16 rồi chọn khóa ở S02. Nếu chưa đăng ký khóa, chọn **Đăng ký** để tạo bản ghi `enrollments`. Khi lưu thành công hoặc đã đăng ký trước đó, chọn **Vào học** để mở S04. Nếu lưu lỗi, ở lại S02 và cho phép thử lại.

## L2. Sinh viên học bài và luyện tập

```mermaid
flowchart LR
    A([S16 Đăng nhập]) --> K{Đã đăng ký khóa?}
    K -- Chưa --> M[S02 Đăng ký khóa] --> B
    K -- Rồi --> B[S04 Học bài<br/>chọn chương, bài]
    B --> C[Xem mô hình phân tử,<br/>bảng tuần hoàn, mô phỏng phản ứng]
    C --> D[Bấm 'Đã học']
    D --> SAVE{Lưu lessonProgress thành công?}
    SAVE -- Không --> RETRY[Thông báo lỗi và thử lại] --> D
    SAVE -- Có --> E{Luyện thêm?}
    E -- Không --> J
    E -- Cân bằng PT --> F[S05 Cân bằng phương trình]
    E -- Bài tập --> G[S06 Làm bài tập]
    F --> T{Đã cân bằng?}
    T -- Chưa --> U[Xem số nguyên tử hai vế] --> F
    T -- Rồi --> G
    G --> H{Đúng?}
    H -- Sai --> I[Xem lời giải] --> G
    H -- Đúng --> J([S08 Tiến độ được cập nhật])
```

## L3. Giao đề → làm bài → chấm → xem điểm (luồng liên vai trò chính)

Luồng này nối Giảng viên (SV2) và Sinh viên (SV1) qua cùng dữ liệu `exams` và `attempts` trong mock API, nên hai bạn cần thống nhất cấu trúc dữ liệu sớm (TASK-07).

```mermaid
sequenceDiagram
    actor GV as Giảng viên
    participant S11 as S11 Quản lý bài & chấm
    participant API as Mock API (db.json)
    actor SV as Sinh viên
    participant S12 as S12 Thống kê lớp
    participant S07 as S07 Làm đề
    participant S08 as S08 Tiến độ

    GV->>S11: Tạo đề từ ngân hàng câu hỏi, đặt thời gian, giao lớp
    S11->>API: POST /exams (status: open)
    API-->>SV: Thông báo có đề mới (S22)
    SV->>S07: Mở đề, làm bài trong thời gian quy định
    S07->>API: POST /attempts (status: submitted)
    Note over S07: Hết giờ → tự nộp
    GV->>S11: Mở tab Chấm bài, nhập điểm + nhận xét
    S11->>API: PATCH /attempts/:id (status: graded)
    API-->>SV: Thông báo đã có điểm (S22)
    SV->>S08: Xem điểm và nhận xét
    GV->>S12: Xem câu khó và sinh viên cần hỗ trợ
    S12-->>S11: Quay lại chấm bài
```

Nếu S11 không tải được danh sách, hiển thị lỗi và nút **Thử lại**. Nếu lưu điểm thất bại, giữ nguyên điểm và nhận xét đang nhập. Chỉ chuyển sang `graded` và thông báo cho sinh viên sau khi lưu thành công. Từ S12, chọn **Chấm bài** để quay lại S11.

**Trạng thái của một bài làm (`attempts.status`):**

```mermaid
stateDiagram-v2
    [*] --> in_progress: SV mở đề
    in_progress --> submitted: SV nộp / hết giờ
    submitted --> graded: GV chấm
    graded --> [*]
    in_progress --> cancelled: GV hủy đề
    submitted --> cancelled: GV hủy đề
```

## L4. Giảng viên dựng học liệu

```mermaid
flowchart LR
    A([S16 Đăng nhập GV]) --> B[S09 Soạn bài giảng]
    B --> C{Cần mô hình phân tử mới?}
    C -- Có --> D[S10 Thiết kế phân tử<br/>đặt nguyên tử, liên kết, hình dạng] --> E[Lưu mô hình]
    E --> F[Quay lại S09, nhúng mô hình]
    C -- Không --> F
    F --> G[Lưu nháp]
    G --> H[Xem trước tại S09 bằng giao diện S04]
    H --> I{Ổn?}
    I -- Chưa --> B
    I -- Rồi --> J([Xuất bản → SV thấy ở S04])
```

**Trạng thái bài giảng (`lessons.status`):** `draft` (nháp) → `published` (đã xuất bản) → `closed` (đã đóng, không xóa).

## L5. Quản trị viên vận hành hệ thống

```mermaid
flowchart LR
    A([S16 Đăng nhập Admin]) --> B[S15 Bảng điều khiển<br/>xem số liệu tổng]
    B --> C[S13 Quản lý tài khoản]
    C --> D{Tài khoản đang chờ}
    D -- Hợp lệ --> E[Duyệt + gán vai trò] --> F([Người dùng được đăng nhập])
    D -- Không hợp lệ --> G([Từ chối])
    B --> H[S14 Quản lý chương]
    H --> I[Tạo / sửa / sắp xếp chương] --> J([GV soạn bài theo chương ở S09])
```

**Trạng thái tài khoản (`users.status`):** `pending` (chờ duyệt) → `active` (hoạt động) hoặc `rejected` (bị từ chối); `active` → `disabled` (vô hiệu hóa).

## L6. Lỗi và phân quyền (áp dụng mọi trang)

```mermaid
flowchart LR
    A([Mở một trang]) --> B{Đã đăng nhập?}
    B -- Chưa, trang cần đăng nhập --> C[S16 Đăng nhập]
    B -- Rồi --> D{Đúng vai trò?}
    D -- Không --> E[S19 403]
    D -- Có --> F[Gọi mock API]
    F --> G{Kết quả}
    G -- Đang chờ phản hồi --> H[Trạng thái Đang tải]
    G -- Không có dữ liệu --> I[Trạng thái Rỗng]
    G -- Lỗi mạng / server --> J[Trạng thái Lỗi + nút Thử lại]
    G -- Có dữ liệu --> K([Hiển thị nội dung])
```
