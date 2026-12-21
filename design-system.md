# ChemStudio Design System – TASK-03

## 1. Mục tiêu

Tập trung các quy tắc giao diện dùng chung vào `css/style.css`: màu sắc, kiểu chữ, spacing, component và trạng thái giao diện. Các trang nên dùng token/component này thay vì tự khai báo màu và khoảng cách riêng lẻ.

## 2. Cách tích hợp

Trong các trang HTML, nạp stylesheet:

```html
<link rel="stylesheet" href="../css/style.css">
```

Điều chỉnh đường dẫn tương đối theo vị trí file HTML. Với trang ở thư mục gốc, dùng `css/style.css`.

## 3. Theme sáng/tối

Mặc định là Light Mode. Để ép giao diện tối, thêm thuộc tính `data-theme` vào thẻ `<html>`:

```html
<html lang="vi" data-theme="dark">
```

Để ép giao diện sáng:

```html
<html lang="vi" data-theme="light">
```

Nếu không đặt thuộc tính, trình duyệt có thể dùng theme theo cài đặt hệ điều hành.

Đổi theme bằng JavaScript:

```js
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("chemstudio-theme", theme);
}

const savedTheme = localStorage.getItem("chemstudio-theme");
if (savedTheme) setTheme(savedTheme);
```

## 4. CSS tokens

| Nhóm | Ví dụ | Công dụng |
|---|---|---|
| Brand | `--color-brand-500` | Màu nhận diện và nút chính |
| Surface | `--color-bg`, `--color-surface` | Nền trang, nền component |
| Text | `--color-text`, `--color-text-muted` | Chữ chính và chữ phụ |
| Semantic | `--color-success`, `--color-danger` | Trạng thái thành công/lỗi |
| Typography | `--font-size-sm`, `--font-weight-semibold` | Cỡ chữ và độ đậm |
| Spacing | `--space-1` đến `--space-16` | Khoảng cách theo bội số 4px |
| Radius | `--radius-sm` đến `--radius-xl` | Bo góc |
| Shadow | `--shadow-sm` đến `--shadow-lg` | Độ nổi của component |

## 5. Màu nguyên tố

Các class nguyên tố hiện có: `element-h`, `element-o`, `element-c`, `element-n`, `element-s`, `element-p`, `element-cl`, `element-na`, `element-ca`.

Ví dụ:

```html
<span class="element-chip element-h">H</span>
<span class="element-chip element-o">O</span>
<span class="element-chip element-c">C</span>
<span class="element-chip element-n">N</span>
```

## 6. Component dùng chung

### Button

```html
<button class="btn btn-primary">Lưu</button>
<button class="btn btn-secondary">Hủy</button>
<button class="btn btn-danger">Xóa</button>
<button class="btn btn-ghost btn-sm">Chi tiết</button>
```

### Card

```html
<section class="card">
  <header class="card-header"><h2>Thông tin bài học</h2></header>
  <div class="card-body"><p>Nội dung hiển thị tại đây.</p></div>
  <footer class="card-footer">Cập nhật gần nhất: hôm nay</footer>
</section>
```

### Form

```html
<div class="form-group">
  <label class="form-label" for="lesson-name">Tên bài học</label>
  <input class="form-control" id="lesson-name" placeholder="Nhập tên bài học">
  <small class="form-hint">Tên bài học không vượt quá 100 ký tự.</small>
</div>
```

Khi dữ liệu không hợp lệ, thêm `aria-invalid="true"` hoặc class `is-invalid` cho trường nhập và hiển thị `.form-error`.

### Table

```html
<div class="table-wrapper">
  <table class="table">
    <thead><tr><th>Tên</th><th>Trạng thái</th></tr></thead>
    <tbody>
      <tr><td>Bài học 01</td><td><span class="badge badge-success">Đã xuất bản</span></td></tr>
    </tbody>
  </table>
</div>
```

### Status badge

Dùng một trong các class: `badge-success`, `badge-warning`, `badge-danger`, `badge-info`, `badge-neutral`.

### Toast

```html
<div class="toast-container" aria-live="polite" aria-atomic="true">
  <div class="toast toast-success" role="status">
    <div>
      <p class="toast-title">Thành công</p>
      <p class="toast-message">Đã lưu thay đổi.</p>
    </div>
  </div>
</div>
```

Toast chỉ cung cấp kiểu hiển thị; JavaScript của trang chịu trách nhiệm tạo, đóng và quản lý thời gian hiển thị.

## 7. Trạng thái dùng chung

### Loading

```html
<div class="state-panel" role="status" aria-live="polite">
  <span class="spinner" aria-hidden="true"></span>
  <h3 class="state-title">Đang tải dữ liệu</h3>
  <p class="state-description">Vui lòng chờ trong giây lát.</p>
</div>
```

### Empty

```html
<div class="state-panel">
  <h3 class="state-title">Chưa có dữ liệu</h3>
  <p class="state-description">Hãy thêm nội dung để bắt đầu.</p>
  <button class="btn btn-primary">Thêm mới</button>
</div>
```

### Error

```html
<div class="state-panel" role="alert">
  <h3 class="state-title">Không thể tải dữ liệu</h3>
  <p class="state-description">Đã xảy ra lỗi. Vui lòng thử lại.</p>
  <button class="btn btn-secondary" type="button">Thử lại</button>
</div>
```

## 8. Quy ước khi phát triển

- Ưu tiên dùng CSS variable thay vì viết trực tiếp mã màu hoặc spacing.
- Dùng component chung trước khi tạo class riêng cho từng trang.
- Không dùng màu sắc làm dấu hiệu duy nhất cho trạng thái; luôn có nhãn chữ.
- Form cần có `label`, thông báo lỗi cần gắn với trường tương ứng khi có thể.
- Kiểm tra giao diện ở màn hình nhỏ và cả hai theme.
- Giữ logic JavaScript của từng trang ở các file JS tương ứng; stylesheet chỉ phụ trách trình bày.
