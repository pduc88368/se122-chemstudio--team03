# Module bảng tuần hoàn (TASK-10)

Người phụ trách: SV2 – Đúc Phạm Minh. Dùng cho S04 (học bài), S05 (cân bằng phương trình), S06 (bài tập, máy tính mol) và mọi trang cần tra nguyên tố.

## Tệp

| Tệp | Nội dung |
|---|---|
| `assets/data/elements.js` | Dữ liệu 118 nguyên tố (`window.CHEM_ELEMENT_ROWS`), chạy được cả khi mở bằng file:// |
| `js/modules/periodic-table.js` | `window.ChemPeriodicTable`: vẽ bảng, tìm kiếm, tra nguyên tố, tính khối lượng mol |
| `css/periodic-table.css` | Giao diện, tiền tố `ptb-`, dùng biến của `css/style.css`, có chế độ tối |
| `pages/periodic-table-demo.html` | Trang xem thử, đọc `elements` và `molecules` từ mock API |

## Nhúng vào trang

```html
<link rel="stylesheet" href="../css/periodic-table.css">
<div id="table"></div>
<script src="../js/api.js"></script>
<script src="../assets/data/elements.js"></script>
<script src="../js/modules/periodic-table.js"></script>
<script>
  const table = ChemPeriodicTable.render('#table', {
    onSelect: el => console.log(el.symbol, el.atomicMass)
  });
  // Ưu tiên tên và nguyên tử khối trong db.json khi tải xong
  api.get('elements').then(list => table.setElements(list)).catch(() => {});
</script>
```

Nếu không tải được API, bảng vẫn dùng được nhờ dữ liệu có sẵn.

## Tùy chọn của `render(target, options)`

| Tùy chọn | Mặc định | Ý nghĩa |
|---|---|---|
| `elements` | `null` | Mảng `elements` từ API. Khớp theo `symbol` hoặc `atomicNumber`; `name`, `atomicMass` của API được ưu tiên |
| `search` | `true` | Ô tìm theo ký hiệu, số hiệu, tên Việt hoặc Anh, không cần dấu ("sat" → Sắt) |
| `legend` | `true` | Chú thích 10 nhóm nguyên tố, bấm để lọc |
| `detail` | `true` | Khung chi tiết: số hiệu, nguyên tử khối, nhóm, chu kỳ, cột, khối, cấu hình electron |
| `names` | `true` | Hiện tên tiếng Việt trong ô khi bảng đủ rộng |
| `highlight` | `[]` | Ký hiệu cần đánh dấu, ví dụ nguyên tố trong phân tử của bài học |
| `selected` | `null` | Chọn sẵn một nguyên tố |
| `onSelect` | `null` | Hàm nhận nguyên tố khi người dùng chọn ô |

`render` trả về bộ điều khiển: `select(query)`, `selected`, `highlight(symbols)`, `filter(category)`, `search(text)`, `setElements(apiElements)`, `destroy()`.

## Hàm tiện ích

```js
ChemPeriodicTable.get('Fe')          // theo ký hiệu
ChemPeriodicTable.get(26)            // theo số hiệu
ChemPeriodicTable.get('sắt')         // theo tên
ChemPeriodicTable.search('clo')      // tìm gần đúng
ChemPeriodicTable.all(apiElements)   // 118 nguyên tố đã gộp dữ liệu API
ChemPeriodicTable.parseFormula('Ca(OH)2')     // { counts: { Ca: 1, O: 2, H: 2 }, order: [...] }
ChemPeriodicTable.molarMass('CuSO4·5H2O')     // { mass: 249.677, parts: [{ symbol, count, atomicMass, percent }] }
```

`parseFormula` hiểu ngoặc tròn, ngoặc vuông, hiđrat (`·`, `.`, `*`), chỉ số dạng ₂ và bỏ qua điện tích ở cuối (`SO4^2-`). Lỗi được ném ra bằng tiếng Việt, ví dụ "Thiếu dấu đóng ngoặc." hoặc "Không có nguyên tố "Xx".". Nhóm S05, S06 dùng chung hàm này để không phải viết lại.

## Bàn phím và trợ năng

- Tab vào bảng, mũi tên để di chuyển theo vị trí ô, Enter hoặc Space để chọn, Home/End về H hoặc Og, Esc để bỏ chọn.
- Trong ô tìm kiếm: Enter chọn kết quả đầu tiên, Esc xóa.
- Mỗi ô có `aria-label` đọc tên, ký hiệu, số hiệu và nguyên tử khối. Kết quả tìm kiếm được báo qua vùng `aria-live`.
- Màn hình hẹp: bảng cuộn ngang trong khung, trang không bị tràn.

## Dữ liệu

- Nguyên tử khối theo IUPAC 2021 (viết gọn). Nguyên tố không có đồng vị bền ghi số khối của đồng vị bền nhất trong ngoặc vuông, ví dụ Tc [98].
- Tên tiếng Việt theo cách gọi trong sách giáo khoa (Hiđro, Nitơ, Lưu huỳnh…).
- `db.json` hiện có 6 nguyên tố (H, C, N, O, Na, Cl). Muốn giảng viên chỉnh được nguyên tố nào thì thêm vào `elements` trong `db.json`; module tự dùng giá trị đó.

## Kiểm thử đã chạy

- Node: đủ 118 nguyên tố, không trùng vị trí; khối s 14, p 36, d 40, f 28; H2O 18,015, H2SO4 98,072, CuSO4·5H2O 249,677 g/mol; 5 công thức sai báo lỗi đúng.
- Chrome với `npm run api`: dữ liệu API được gộp (Cl lấy từ db.json), tìm "sat" ra Sắt, lọc Halogen còn 6 ô, phím mũi tên Fe→Ru→Rh, Ba→Hf, Og→Lu, đánh dấu NH3 ra H, N; không lỗi console.
- Giao diện 375 px, 1000 px, 1536 px và chế độ tối.
