// ChemStudio – module bảng tuần hoàn tương tác (TASK-10 – SV2).
// Dùng cho S04 (học bài), S05 (cân bằng phương trình), S06 (bài tập, máy tính mol) và các trang cần tra nguyên tố.
//
//   <script src="../assets/data/elements.js"></script>   // 118 nguyên tố
//   <script src="../js/modules/periodic-table.js"></script>
//   const table = ChemPeriodicTable.render('#table', { elements: apiElements, onSelect: el => … });
//   ChemPeriodicTable.molarMass('H2SO4')  →  { mass: 98.072, parts: [...] }
//
// Dữ liệu: bảng nội bộ 118 nguyên tố (assets/data/elements.js). Nếu truyền "elements" từ API (db.json, TASK-07),
// tên và nguyên tử khối trong API được ưu tiên, nên giảng viên sửa db.json là bảng cập nhật theo.
(() => {
  'use strict';

  /* ------------------------------------------------------------------ */
  /* 1. Dữ liệu                                                          */
  /* ------------------------------------------------------------------ */
  const CATEGORIES = [
    { key: 'alkali-metal',          label: 'Kim loại kiềm' },
    { key: 'alkaline-earth-metal',  label: 'Kim loại kiềm thổ' },
    { key: 'transition-metal',      label: 'Kim loại chuyển tiếp' },
    { key: 'post-transition-metal', label: 'Kim loại yếu' },
    { key: 'metalloid',             label: 'Á kim' },
    { key: 'nonmetal',              label: 'Phi kim' },
    { key: 'halogen',               label: 'Halogen' },
    { key: 'noble-gas',             label: 'Khí hiếm' },
    { key: 'lanthanide',            label: 'Họ Lantan' },
    { key: 'actinide',              label: 'Họ Actini' }
  ];
  const CATEGORY_LABEL = Object.fromEntries(CATEGORIES.map(c => [c.key, c.label]));
  const BLOCK_OF = el => {
    if (el.category === 'lanthanide' || el.category === 'actinide') return el.number === 71 || el.number === 103 ? 'd' : 'f';
    if (el.group <= 2 || el.number === 2) return 's';
    if (el.group >= 13) return 'p';
    return 'd';
  };

  let BASE = null; // danh sách chuẩn, dựng một lần từ window.CHEM_ELEMENT_ROWS
  function baseElements() {
    if (BASE) return BASE;
    const rows = window.CHEM_ELEMENT_ROWS;
    if (!Array.isArray(rows) || !rows.length) return [];
    BASE = rows.map(([number, symbol, name, nameVi, atomicMass, estimated, category, period, group, x, y, config]) => {
      const el = { number, symbol, name, nameVi, atomicMass, massIsEstimated: !!estimated, category, period, group: group || null, x, y, electronConfiguration: config };
      el.block = BLOCK_OF(el);
      return el;
    });
    return BASE;
  }

  /** Gộp dữ liệu nội bộ với mảng elements của API (khớp theo ký hiệu hoặc số hiệu). */
  function mergeElements(apiElements) {
    const base = baseElements();
    if (!Array.isArray(apiElements) || !apiElements.length) return base.map(el => ({ ...el }));
    const bySymbol = new Map(apiElements.filter(Boolean).map(e => [String(e.symbol), e]));
    return base.map(el => {
      const api = bySymbol.get(el.symbol) || apiElements.find(e => e && Number(e.atomicNumber) === el.number);
      if (!api) return { ...el };
      const mass = Number(api.atomicMass);
      return {
        ...el,
        id: api.id,
        name: api.name || el.name,
        atomicMass: Number.isFinite(mass) && mass > 0 ? mass : el.atomicMass,
        fromApi: true
      };
    });
  }

  const normalizeText = text => String(text ?? '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D')
    .toLowerCase().trim();

  function findIn(list, query) {
    if (query == null) return null;
    if (typeof query === 'number' || /^\d+$/.test(String(query).trim())) return list.find(e => e.number === Number(query)) || null;
    const text = String(query).trim();
    return list.find(e => e.symbol === text) || list.find(e => e.symbol.toLowerCase() === text.toLowerCase()) ||
      list.find(e => normalizeText(e.nameVi) === normalizeText(text) || normalizeText(e.name) === normalizeText(text)) || null;
  }

  /** Tìm nguyên tố theo ký hiệu ("Fe"), số hiệu (26) hoặc tên ("sắt", "iron"). */
  const get = (query, apiElements) => findIn(apiElements ? mergeElements(apiElements) : baseElements(), query);

  /** Tìm gần đúng cho ô tìm kiếm: ký hiệu, số hiệu, tên Việt/Anh (không dấu). */
  function search(query, list = baseElements()) {
    const q = normalizeText(query);
    if (!q) return [];
    if (/^\d+$/.test(q)) return list.filter(e => String(e.number) === q);
    const exact = list.filter(e => e.symbol.toLowerCase() === q);
    const rest = list.filter(e => !exact.includes(e) &&
      (normalizeText(e.nameVi).includes(q) || normalizeText(e.name).includes(q) || (q.length <= 2 && e.symbol.toLowerCase().startsWith(q))));
    return [...exact, ...rest];
  }

  /* ------------------------------------------------------------------ */
  /* 2. Công thức và khối lượng mol (dùng cho S05, S06)                  */
  /* ------------------------------------------------------------------ */
  const SUBSCRIPT = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9' };

  /**
   * Đọc công thức: "H2SO4", "Ca(OH)2", "CuSO4·5H2O", "[Fe(CN)6]3-", "H₂O".
   * Trả về { counts: {H: 2, ...}, order: [...] } hoặc ném Error với thông báo tiếng Việt.
   */
  function parseFormula(formula) {
    let text = String(formula ?? '').replace(/[₀-₉]/g, ch => SUBSCRIPT[ch]).replace(/\s+/g, '');
    text = text.replace(/\^?\d*[+-]$/, ''); // bỏ điện tích ở cuối: SO4^2-, NH4+
    if (!text) throw new Error('Chưa nhập công thức.');
    const parts = text.split(/[·.*]/); // hiđrat: CuSO4·5H2O
    const counts = {};
    const order = [];
    const known = new Set(baseElements().map(e => e.symbol));
    parts.forEach(part => {
      const lead = part.match(/^(\d+)(?=[A-Z([])/);
      const factor = lead ? Number(lead[1]) : 1;
      const body = lead ? part.slice(lead[1].length) : part;
      const stack = [{}];
      const re = /([A-Z][a-z]?)(\d*)|([([])|([)\]])(\d*)|(.)/g;
      let m;
      while ((m = re.exec(body))) {
        if (m[1]) {
          if (!known.has(m[1])) throw new Error('Không có nguyên tố "' + m[1] + '".');
          const top = stack[stack.length - 1];
          top[m[1]] = (top[m[1]] || 0) + Number(m[2] || 1);
          if (!order.includes(m[1])) order.push(m[1]);
        } else if (m[3]) stack.push({});
        else if (m[4]) {
          if (stack.length < 2) throw new Error('Thừa dấu đóng ngoặc.');
          const group = stack.pop();
          const top = stack[stack.length - 1];
          Object.entries(group).forEach(([el, n]) => { top[el] = (top[el] || 0) + n * Number(m[5] || 1); });
        } else throw new Error('Ký tự "' + m[6] + '" không hợp lệ trong công thức.');
      }
      if (stack.length !== 1) throw new Error('Thiếu dấu đóng ngoặc.');
      Object.entries(stack[0]).forEach(([el, n]) => { counts[el] = (counts[el] || 0) + n * factor; });
    });
    if (!order.length) throw new Error('Công thức chưa có nguyên tố nào.');
    return { counts, order };
  }

  /**
   * Khối lượng mol (g/mol). Trả về { formula, mass, parts: [{ symbol, name, count, atomicMass, subtotal, percent }] }.
   * apiElements (tùy chọn): dùng nguyên tử khối trong db.json nếu có.
   */
  function molarMass(formula, apiElements) {
    const { counts, order } = parseFormula(formula);
    const list = apiElements ? mergeElements(apiElements) : baseElements();
    const parts = order.map(symbol => {
      const el = findIn(list, symbol);
      return { symbol, name: el.nameVi, count: counts[symbol], atomicMass: el.atomicMass, subtotal: el.atomicMass * counts[symbol], estimated: el.massIsEstimated };
    });
    const mass = parts.reduce((sum, p) => sum + p.subtotal, 0);
    parts.forEach(p => { p.percent = (p.subtotal / mass) * 100; });
    return { formula: String(formula).trim(), mass: Math.round(mass * 1000) / 1000, parts };
  }

  /* ------------------------------------------------------------------ */
  /* 3. Hiển thị                                                        */
  /* ------------------------------------------------------------------ */
  const escapeHTML = text => String(text).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const fmt = (n, digits = 3) => Number(n).toLocaleString('vi-VN', { maximumFractionDigits: digits });
  const massText = el => el.massIsEstimated ? '[' + fmt(el.atomicMass, 0) + ']' : fmt(el.atomicMass, 4);
  const configHTML = text => escapeHTML(text).replace(/([spdf])(\d+)/g, '$1<sup>$2</sup>');

  let instanceCount = 0;
  const DEFAULTS = {
    elements: null,        // mảng elements từ API (tùy chọn)
    search: true,          // ô tìm kiếm
    legend: true,          // chú thích nhóm, bấm để lọc
    detail: true,          // khung chi tiết nguyên tố đang chọn
    names: true,           // hiện tên tiếng Việt dưới ký hiệu
    highlight: [],         // ký hiệu cần làm nổi bật, ví dụ nguyên tố trong bài học
    selected: null,        // chọn sẵn (ký hiệu hoặc số hiệu)
    onSelect: null,        // (element) => {}
    label: 'Bảng tuần hoàn các nguyên tố hóa học'
  };

  function render(target, options = {}) {
    const root = typeof target === 'string' ? document.querySelector(target) : target;
    if (!root) throw new Error('Không tìm thấy vùng hiển thị bảng tuần hoàn.');
    if (root.chemPeriodicTable) root.chemPeriodicTable.destroy();
    const opts = { ...DEFAULTS, ...options };
    const uid = 'ptb' + (++instanceCount);
    let list = mergeElements(opts.elements);
    const state = { selected: null, filter: null, query: '', highlight: new Set(opts.highlight || []) };

    root.classList.add('ptb');
    if (!list.length) {
      root.innerHTML = '<p class="error-message" role="alert">Chưa nạp dữ liệu nguyên tố. Thêm &lt;script src="../assets/data/elements.js"&gt; trước module bảng tuần hoàn.</p>';
      return { element: root, destroy() { root.innerHTML = ''; root.classList.remove('ptb'); } };
    }

    root.innerHTML =
      (opts.search ?
        '<div class="ptb-tools">' +
          '<label class="ptb-search"><span class="ptb-sr">Tìm nguyên tố</span>' +
            '<input class="form-control" type="search" placeholder="Tìm theo ký hiệu, tên hoặc số hiệu (vd: Fe, sắt, 26)" autocomplete="off" aria-describedby="' + uid + '-status">' +
          '</label>' +
          '<p class="ptb-status" id="' + uid + '-status" role="status" aria-live="polite"></p>' +
        '</div>' : '') +
      (opts.legend ? '<div class="ptb-legend" role="group" aria-label="Lọc theo nhóm nguyên tố"></div>' : '') +
      '<div class="ptb-body">' +
        '<div class="ptb-scroll" tabindex="-1">' +
          '<div class="ptb-grid' + (opts.names ? '' : ' ptb-no-names') + '" role="grid" aria-label="' + escapeHTML(opts.label) + '"></div>' +
        '</div>' +
        (opts.detail ? '<aside class="ptb-detail" aria-live="polite"></aside>' : '') +
      '</div>';

    const grid = root.querySelector('.ptb-grid');
    const input = root.querySelector('.ptb-search input');
    const status = root.querySelector('.ptb-status');
    const legend = root.querySelector('.ptb-legend');
    const detail = root.querySelector('.ptb-detail');
    const cells = new Map(); // number → button

    function buildGrid() {
      grid.innerHTML = '';
      cells.clear();
      // Nhãn cột 1–18 và hàng chu kỳ 1–7
      for (let g = 1; g <= 18; g++) grid.insertAdjacentHTML('beforeend', '<span class="ptb-axis" style="grid-column:' + (g + 1) + ';grid-row:1" aria-hidden="true">' + g + '</span>');
      for (let p = 1; p <= 7; p++) grid.insertAdjacentHTML('beforeend', '<span class="ptb-axis" style="grid-column:1;grid-row:' + (p + 1) + '" aria-hidden="true">' + p + '</span>');
      // Ô giữ chỗ cho họ Lantan, Actini ở nhóm 3
      grid.insertAdjacentHTML('beforeend', '<span class="ptb-gap ptb-c-lanthanide" style="grid-column:4;grid-row:7" aria-hidden="true">57–71</span>');
      grid.insertAdjacentHTML('beforeend', '<span class="ptb-gap ptb-c-actinide" style="grid-column:4;grid-row:8" aria-hidden="true">89–103</span>');
      list.forEach(el => {
        // Lưới: hàng 1 là nhãn cột, hàng 2–8 là chu kỳ 1–7, hàng 9 để trống, hàng 10–11 là họ Lantan, Actini (y = 9, 10).
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ptb-cell ptb-c-' + el.category;
        btn.style.gridColumn = String(el.x + 1);
        btn.style.gridRow = String(el.y + 1);
        btn.dataset.number = el.number;
        btn.tabIndex = -1;
        btn.setAttribute('role', 'gridcell');
        btn.title = el.nameVi + ' · ' + el.name;
        btn.setAttribute('aria-label', el.nameVi + ', ' + el.symbol + ', số hiệu ' + el.number + ', nguyên tử khối ' + massText(el));
        btn.innerHTML = '<span class="ptb-z">' + el.number + '</span><strong class="ptb-sym">' + escapeHTML(el.symbol) + '</strong>' +
          '<span class="ptb-name">' + escapeHTML(el.nameVi) + '</span><span class="ptb-mass">' + massText(el) + '</span>';
        grid.append(btn);
        cells.set(el.number, btn);
      });
      const first = cells.get(1);
      if (first) first.tabIndex = 0;
    }

    function buildLegend() {
      if (!legend) return;
      legend.innerHTML = CATEGORIES.map(c =>
        '<button type="button" class="ptb-chip" data-category="' + c.key + '" aria-pressed="false"><span class="ptb-swatch ptb-c-' + c.key + '"></span>' + c.label + '</button>'
      ).join('') + '<button type="button" class="ptb-chip ptb-chip-clear" data-category="" hidden>Bỏ lọc</button>';
    }

    function applyMarks() {
      const matches = state.query ? new Set(search(state.query, list).map(e => e.number)) : null;
      list.forEach(el => {
        const btn = cells.get(el.number);
        const dim = (state.filter && el.category !== state.filter) || (matches && !matches.has(el.number));
        btn.classList.toggle('is-dim', !!dim);
        btn.classList.toggle('is-match', !!matches && matches.has(el.number));
        btn.classList.toggle('is-highlight', state.highlight.has(el.symbol));
        btn.classList.toggle('is-selected', state.selected === el.number);
        btn.setAttribute('aria-selected', String(state.selected === el.number));
      });
      if (legend) {
        legend.querySelectorAll('[data-category]').forEach(b => {
          if (b.dataset.category) b.setAttribute('aria-pressed', String(b.dataset.category === state.filter));
        });
        legend.querySelector('.ptb-chip-clear').hidden = !state.filter;
      }
      if (status) {
        if (!state.query) status.textContent = '';
        else if (!matches.size) status.textContent = 'Không tìm thấy nguyên tố nào khớp "' + state.query + '".';
        else status.textContent = 'Tìm thấy ' + matches.size + ' nguyên tố. Nhấn Enter để chọn ' + search(state.query, list)[0].nameVi + '.';
      }
    }

    function renderDetail() {
      if (!detail) return;
      const el = list.find(e => e.number === state.selected);
      if (!el) {
        detail.innerHTML = '<p class="ptb-detail-empty">Chọn một ô để xem số hiệu, nguyên tử khối, cấu hình electron và vị trí của nguyên tố.</p>';
        return;
      }
      const rows = [
        ['Số hiệu nguyên tử', el.number],
        ['Nguyên tử khối', massText(el) + (el.massIsEstimated ? ' (số khối đồng vị bền nhất)' : '')],
        ['Nhóm nguyên tố', CATEGORY_LABEL[el.category] || el.category],
        ['Chu kỳ', el.period],
        ['Nhóm (cột)', el.group || '3 (họ ' + (el.category === 'actinide' ? 'Actini' : 'Lantan') + ')'],
        ['Khối', el.block],
        ['Cấu hình electron', configHTML(el.electronConfiguration)]
      ];
      detail.innerHTML =
        '<div class="ptb-detail-head ptb-c-' + el.category + '"><span>' + el.number + '</span><strong>' + escapeHTML(el.symbol) + '</strong></div>' +
        '<h3 class="ptb-detail-title">' + escapeHTML(el.nameVi) + ' <small>' + escapeHTML(el.name) + '</small></h3>' +
        '<dl class="ptb-detail-list">' + rows.map(([k, v]) => '<dt>' + k + '</dt><dd>' + v + '</dd>').join('') + '</dl>';
    }

    function select(query, { focus = false, silent = false } = {}) {
      const el = query == null ? null : findIn(list, query);
      state.selected = el ? el.number : null;
      applyMarks();
      renderDetail();
      if (el) {
        cells.forEach(b => { b.tabIndex = -1; });
        const btn = cells.get(el.number);
        btn.tabIndex = 0;
        if (focus) btn.focus({ preventScroll: true });
        // Chỉ cuộn ngang khung bảng (trên điện thoại) để ô đang chọn hiện ra, không cuộn cả trang.
        const scroller = root.querySelector('.ptb-scroll');
        if (btn.offsetLeft < scroller.scrollLeft) scroller.scrollLeft = btn.offsetLeft - 24;
        else if (btn.offsetLeft + btn.offsetWidth > scroller.scrollLeft + scroller.clientWidth) scroller.scrollLeft = btn.offsetLeft + btn.offsetWidth - scroller.clientWidth + 24;
        if (!silent && typeof opts.onSelect === 'function') opts.onSelect({ ...el });
      }
      return el ? { ...el } : null;
    }

    // Di chuyển bằng phím mũi tên theo vị trí ô trên lưới.
    function neighbour(el, dx, dy) {
      const candidates = list.filter(e => (dx ? e.y === el.y && Math.sign(e.x - el.x) === dx : e.x === el.x && Math.sign(e.y - el.y) === dy));
      if (!candidates.length && dy) { // không có ô thẳng hàng: chọn ô gần nhất ở hàng kế tiếp
        const rows = [...new Set(list.map(e => e.y))].sort((a, b) => a - b);
        const next = rows[rows.indexOf(el.y) + dy];
        if (next == null) return null;
        return list.filter(e => e.y === next).sort((a, b) => Math.abs(a.x - el.x) - Math.abs(b.x - el.x))[0];
      }
      return candidates.sort((a, b) => Math.abs(a.x - el.x) + Math.abs(a.y - el.y) - (Math.abs(b.x - el.x) + Math.abs(b.y - el.y)))[0] || null;
    }

    const onGridClick = event => {
      const btn = event.target.closest('.ptb-cell');
      if (btn) select(Number(btn.dataset.number));
    };
    const onGridKey = event => {
      const btn = event.target.closest('.ptb-cell');
      if (!btn) return;
      const el = list.find(e => e.number === Number(btn.dataset.number));
      const moves = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
      if (moves[event.key]) {
        event.preventDefault();
        const next = neighbour(el, ...moves[event.key]);
        if (next) {
          cells.forEach(b => { b.tabIndex = -1; });
          const target = cells.get(next.number);
          target.tabIndex = 0;
          target.focus();
        }
      } else if (event.key === 'Home' || event.key === 'End') {
        event.preventDefault();
        const target = cells.get(event.key === 'Home' ? 1 : list[list.length - 1].number);
        cells.forEach(b => { b.tabIndex = -1; });
        target.tabIndex = 0;
        target.focus();
      } else if (event.key === 'Escape') {
        select(null);
      }
    };
    const onLegend = event => {
      const chip = event.target.closest('[data-category]');
      if (!chip) return;
      state.filter = chip.dataset.category && chip.dataset.category !== state.filter ? chip.dataset.category : null;
      applyMarks();
    };
    const onInput = () => { state.query = input.value.trim(); applyMarks(); };
    const onSearchKey = event => {
      if (event.key === 'Enter') {
        event.preventDefault();
        const first = search(input.value, list)[0];
        if (first) select(first.number, { focus: true });
      } else if (event.key === 'Escape' && input.value) {
        input.value = '';
        onInput();
      }
    };

    buildGrid();
    buildLegend();
    grid.addEventListener('click', onGridClick);
    grid.addEventListener('keydown', onGridKey);
    if (legend) legend.addEventListener('click', onLegend);
    if (input) { input.addEventListener('input', onInput); input.addEventListener('keydown', onSearchKey); }
    if (opts.selected != null) select(opts.selected, { silent: true });
    else { applyMarks(); renderDetail(); }

    const controller = {
      element: root,
      select: (query, o) => select(query, o),
      get selected() { const el = list.find(e => e.number === state.selected); return el ? { ...el } : null; },
      /** Làm nổi bật các nguyên tố (mảng ký hiệu), ví dụ nguyên tố trong phân tử của bài học. */
      highlight(symbols) { state.highlight = new Set(symbols || []); applyMarks(); },
      /** Lọc theo nhóm (khóa trong CATEGORIES) hoặc null để bỏ lọc. */
      filter(category) { state.filter = category || null; applyMarks(); },
      search(query) { state.query = String(query || ''); if (input) input.value = state.query; applyMarks(); return search(state.query, list).map(e => ({ ...e })); },
      /** Cập nhật dữ liệu API (vd. sau khi tải lại elements). */
      setElements(apiElements) { list = mergeElements(apiElements); const keep = state.selected; buildGrid(); select(keep, { silent: true }); },
      destroy() {
        grid.removeEventListener('click', onGridClick);
        grid.removeEventListener('keydown', onGridKey);
        root.classList.remove('ptb');
        root.innerHTML = '';
        if (root.chemPeriodicTable === controller) delete root.chemPeriodicTable;
      }
    };
    root.chemPeriodicTable = controller;
    return controller;
  }

  window.ChemPeriodicTable = {
    render,
    get,
    search: (query, apiElements) => search(query, apiElements ? mergeElements(apiElements) : baseElements()).map(e => ({ ...e })),
    all: apiElements => mergeElements(apiElements),
    parseFormula,
    molarMass,
    CATEGORIES
  };
})();
