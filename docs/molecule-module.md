# TASK-09 · Module vẽ mô hình phân tử

Nhánh `feature/molecule-module` → `dev` · Phụ trách: SV2 – Đúc Phạm Minh

Module vẽ mô hình que–cầu 3D bằng SVG, không dùng thư viện ngoài. Các màn hình dùng chung:

| Màn hình | Cách dùng |
|---|---|
| S01 Trang chủ, S03 Thư viện phân tử | `ChemMolecule.toSVG()` làm ảnh thu nhỏ, `render()` cho khung xem chi tiết |
| S04 Học bài | `render()` mô hình của bài (`lessons.moleculeId`) |
| S09 Soạn bài giảng | `render()` để xem trước mô hình nhúng |
| S10 Thiết kế phân tử (TASK-20) | `render({ selectable: true })` + `addAtom`, `removeAtom`, `setBond`, `validate`, `inferShape` |

Xem thử: chạy `npm run api`, mở [pages/molecule-demo.html](../pages/molecule-demo.html) bằng Live Server. Nếu chưa có mock API, trang báo lỗi và cho chọn **Dùng dữ liệu mẫu**.

## Nạp vào trang

```html
<link rel="stylesheet" href="../css/style.css">
<link rel="stylesheet" href="../css/responsive.css">
<link rel="stylesheet" href="../css/molecule.css">
...
<div id="viewer"></div>
<script src="../js/api.js"></script>
<script src="../js/modules/molecule.js"></script>
<script>
  (async () => {
    const [molecule, elements] = await Promise.all([api.get('molecules/1'), api.get('elements')]);
    const view = ChemMolecule.render('#viewer', molecule, { elements });
  })();
</script>
```

## Dữ liệu

Dùng đúng cấu trúc `molecules` trong `db.json` (TASK-07), không cần thêm trường:

```json
{ "id": 1, "name": "Nước", "formula": "H2O", "shape": "Gấp khúc",
  "atoms": [{ "id": 1, "symbol": "O" }, { "id": 2, "symbol": "H" }, { "id": 3, "symbol": "H" }],
  "bonds": [{ "from": 1, "to": 2, "order": 1 }, { "from": 1, "to": 3, "order": 1 }] }
```

- Không có tọa độ: module lấy nguyên tử nhiều liên kết nhất làm tâm. Nó hướng các liên kết theo `shape` (nếu số liên kết khớp), không thì theo thuyết VSEPR. Các nguyên tử còn lại được dựng lan dần theo VSEPR của từng nguyên tử, nên phân tử nhiều tâm như C₂H₅OH vẫn vẽ được.
- Có tọa độ `x`, `y` (và `z` tùy chọn) ở **mọi** nguyên tử: module dùng đúng tọa độ đó. Phân tử có vòng (benzen…) nên lưu tọa độ, vì cách dựng tự động không khép vòng. `view.getCoordinates()` trả về tọa độ đang dùng để lưu lại.
- `shape` nhận tiếng Việt có hoặc không dấu, hoặc khóa tiếng Anh: Thẳng, Gấp khúc, Tam giác phẳng, Chóp tam giác, Tứ diện, Vuông phẳng, Lưỡng chóp tam giác, Bát diện (`ChemMolecule.SHAPES`).
- `elements` (từ API) chỉ dùng để hiện tên, số hiệu, nguyên tử khối trong chú thích. Thiếu thì module dùng bảng nội bộ.
- Màu nguyên tử lấy biến `--atom-h`, `--atom-o`, `--atom-c`, `--atom-n` của TASK-03 nếu có. Nếu chưa có biến thì dùng đúng mã màu trong design system. Các nguyên tố khác (S, Cl, F, P, Na…) có màu riêng trong module.

## API

### `ChemMolecule.render(target, molecule, options) → view`

| Tùy chọn | Mặc định | Ý nghĩa |
|---|---|---|
| `elements` | `[]` | Mảng `elements` từ API cho chú thích |
| `interactive` | `true` | Kéo để xoay, phím mũi tên, `+`/`−`, `0` để đặt lại |
| `toolbar`, `legend`, `labels` | `true` | Thanh phóng to / tự xoay, chú thích nguyên tố, ký hiệu trên quả cầu |
| `angles` | `true` | Cung và số đo góc liên kết quanh nguyên tử trung tâm |
| `selectable` | `false` | Bấm nguyên tử để chọn (viền đứt) |
| `onAtomClick(atom, event)` | – | Gọi khi bấm nguyên tử |
| `onCanvasClick(event)` | – | Gọi khi bấm vào khoảng trống |
| `emptyText` | "Chưa có nguyên tử nào…" | Nội dung trạng thái rỗng |
| `view` | `{ yaw: -20, pitch: 12, zoom: 1 }` | Góc nhìn ban đầu |

`view` trả về: `update(molecule)`, `select(atomId)`, `selected`, `resetView()`, `setView({yaw, pitch, zoom})`, `getView()`, `getCoordinates()`, `toSVG()`, `destroy()`. Gọi `render` lại trên cùng phần tử sẽ tự gỡ khung cũ.

Trạng thái giao diện: **rỗng** dùng `.empty-state`, **lỗi dữ liệu** dùng `.error-message` với `role="alert"`. Trạng thái **đang tải** do trang gọi API tự hiển thị (xem trang demo).

### Hàm xử lý dữ liệu (không cần DOM)

| Hàm | Trả về |
|---|---|
| `validate(molecule)` | `{ valid, errors[], warnings[], message }`, ví dụ `message = "Đúng hóa trị của H và O"` |
| `inferShape(molecule)` | `{ key, label, angle }` theo VSEPR, ví dụ NH₃ → Chóp tam giác, 107° |
| `formula(molecule)` | Công thức theo hệ Hill: `"H2O"`, `"CH4"`, `"C2H6O"` |
| `displayFormula(molecule)` | Giữ `formula` đã lưu (`"NH3"`) nếu khớp với nguyên tử, không thì dùng hệ Hill |
| `formulaHTML("H2O")` | `"H<sub>2</sub>O"` |
| `parseFormula("Ca(OH)2")` | `{ Ca: 1, O: 2, H: 2 }` |
| `stats(molecule)` | `{ atomCount, bondCount, bonds: {1,2,3}, elements }` |
| `addAtom(m, symbol, { bondTo, order })` | Phân tử mới có thêm nguyên tử (id tự tăng) |
| `removeAtom(m, atomId)` | Phân tử mới, bỏ nguyên tử và các liên kết của nó |
| `setBond(m, from, to, order)` | Đặt bậc liên kết; `order = 0` để xóa liên kết |
| `changeElement(m, atomId, symbol)` | Đổi nguyên tố của một nguyên tử |
| `toSVG(molecule, { width, height, view, angles })` | Chuỗi SVG độc lập để làm ảnh thu nhỏ hoặc tải về |

Các hàm soạn thảo không sửa dữ liệu gốc. Chúng cũng bỏ tọa độ đã lưu để module dựng lại hình.

`validate` báo **lỗi** khi: chưa có nguyên tử, mã nguyên tử trùng, liên kết trỏ tới nguyên tử không tồn tại, bậc liên kết khác 1–3, liên kết lặp, nguyên tử thiếu hoặc vượt hóa trị. Nó báo **cảnh báo** khi: có nguyên tử chưa nối, `formula` không khớp với các nguyên tử, hoặc nguyên tố chưa có dữ liệu hóa trị.

## Kiểm tra trước khi duyệt

1. Mở trang demo, bấm lần lượt 5 mô hình mẫu. Kiểm tra hình dạng và góc: H₂O 104,5°, CO₂ thẳng, CH₄ tứ diện 109,5°, NH₃ chóp 107°. Bảng thuộc tính phải báo "Đúng hóa trị".
2. Kéo để xoay, thử phím mũi tên, `+`, `−`, `0`. Bấm **Tự xoay** và **Đặt lại**. Rê chuột lên nguyên tử để xem chú thích.
3. Vẽ thử: chọn một nguyên tử, thêm nguyên tố, đổi bậc liên kết, xóa, hoàn tác. Thử vượt hóa trị (ví dụ thêm H vào H) để thấy thông báo lỗi.
4. Tắt mock API rồi tải lại để kiểm tra trạng thái lỗi và nút **Thử lại**, **Dùng dữ liệu mẫu**. Bấm **Vẽ mới** để xem trạng thái rỗng.
5. Đổi chế độ tối, thử ở 375 px và 1440 px, kéo để xoay trên điện thoại.
