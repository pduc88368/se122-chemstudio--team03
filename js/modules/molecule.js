// ChemStudio – module vẽ mô hình phân tử dạng que–cầu 3D bằng SVG (TASK-09 – SV2).
// Dùng chung cho S01, S03, S04 (xem) và S09, S10 (soạn). Không phụ thuộc thư viện ngoài.
//
//   const view = ChemMolecule.render('#viewer', molecule, { elements });
//   view.update(nextMolecule);  view.destroy();
//   ChemMolecule.validate(molecule)  ·  ChemMolecule.toSVG(molecule)
//
// Dữ liệu vào theo db.json (TASK-07):
//   { id, name, formula, shape, atoms: [{ id, symbol, x?, y?, z? }], bonds: [{ from, to, order }] }
// Nếu nguyên tử chưa có tọa độ, module tự dựng hình theo "shape" hoặc theo VSEPR.
(() => {
  'use strict';

  /* ------------------------------------------------------------------ */
  /* 1. Dữ liệu nguyên tố tối thiểu để vẽ và kiểm tra hóa trị            */
  /* ------------------------------------------------------------------ */
  // color: màu quả cầu (dùng biến TASK-03 khi có), text: màu ký hiệu,
  // r: bán kính cộng hóa trị (pm), valence: các hóa trị hợp lệ, ve: số electron hóa trị.
  const ELEMENTS = {
    H:  { vi: 'Hiđro',    name: 'Hydrogen',   z: 1,  color: 'var(--atom-h, #ffffff)', text: '#1e293b', r: 31,  valence: [1], ve: 1, outline: true },
    B:  { vi: 'Bo',       name: 'Boron',      z: 5,  color: '#f59e0b', text: '#1e293b', r: 84,  valence: [3], ve: 3 },
    C:  { vi: 'Cacbon',   name: 'Carbon',     z: 6,  color: 'var(--atom-c, #475569)', text: '#ffffff', r: 76,  valence: [4], ve: 4 },
    N:  { vi: 'Nitơ',     name: 'Nitrogen',   z: 7,  color: 'var(--atom-n, #2563eb)', text: '#ffffff', r: 71,  valence: [3], ve: 5 },
    O:  { vi: 'Oxi',      name: 'Oxygen',     z: 8,  color: 'var(--atom-o, #dc2626)', text: '#ffffff', r: 66,  valence: [2], ve: 6 },
    F:  { vi: 'Flo',      name: 'Fluorine',   z: 9,  color: '#84cc16', text: '#1e293b', r: 57,  valence: [1], ve: 7 },
    Na: { vi: 'Natri',    name: 'Sodium',     z: 11, color: '#8b5cf6', text: '#ffffff', r: 166, valence: [1], ve: 1 },
    Mg: { vi: 'Magie',    name: 'Magnesium',  z: 12, color: '#15803d', text: '#ffffff', r: 141, valence: [2], ve: 2 },
    Al: { vi: 'Nhôm',     name: 'Aluminium',  z: 13, color: '#94a3b8', text: '#1e293b', r: 121, valence: [3], ve: 3 },
    Si: { vi: 'Silic',    name: 'Silicon',    z: 14, color: '#a8a29e', text: '#1e293b', r: 111, valence: [4], ve: 4 },
    P:  { vi: 'Photpho',  name: 'Phosphorus', z: 15, color: '#f97316', text: '#ffffff', r: 107, valence: [3, 5], ve: 5 },
    S:  { vi: 'Lưu huỳnh', name: 'Sulfur',    z: 16, color: '#eab308', text: '#1e293b', r: 105, valence: [2, 4, 6], ve: 6 },
    Cl: { vi: 'Clo',      name: 'Chlorine',   z: 17, color: '#22c55e', text: '#1e293b', r: 102, valence: [1, 3, 5, 7], ve: 7 },
    K:  { vi: 'Kali',     name: 'Potassium',  z: 19, color: '#7c3aed', text: '#ffffff', r: 203, valence: [1], ve: 1 },
    Ca: { vi: 'Canxi',    name: 'Calcium',    z: 20, color: '#16a34a', text: '#ffffff', r: 176, valence: [2], ve: 2 },
    Br: { vi: 'Brom',     name: 'Bromine',    z: 35, color: '#9a3412', text: '#ffffff', r: 120, valence: [1, 3, 5, 7], ve: 7 },
    I:  { vi: 'Iot',      name: 'Iodine',     z: 53, color: '#6d28d9', text: '#ffffff', r: 139, valence: [1, 3, 5, 7], ve: 7 }
  };
  const FALLBACK_ELEMENT = { vi: '', name: '', color: '#ec4899', text: '#ffffff', r: 100, valence: null, ve: null };
  const elementOf = symbol => ELEMENTS[symbol] || FALLBACK_ELEMENT;

  /* ------------------------------------------------------------------ */
  /* 2. Hình học phân tử (VSEPR)                                          */
  /* ------------------------------------------------------------------ */
  const DEG = Math.PI / 180;

  // n hướng quanh trục ±y, mọi cặp hướng tạo góc angleDeg (dùng cho chóp, tứ diện, tam giác phẳng).
  function cone(n, angleDeg, axisSign, offsetDeg = 30) {
    const sin2 = (1 - Math.cos(angleDeg * DEG)) / (1 - Math.cos((2 * Math.PI) / n));
    const s = Math.sqrt(Math.min(1, Math.max(0, sin2)));
    const c = Math.sqrt(1 - s * s);
    return Array.from({ length: n }, (_, k) => {
      const b = (offsetDeg + (k * 360) / n) * DEG;
      return [s * Math.cos(b), axisSign * c, s * Math.sin(b)];
    });
  }
  function bent(angle) {
    const h = (angle / 2) * DEG;
    return [[Math.sin(h), -Math.cos(h), 0], [-Math.sin(h), -Math.cos(h), 0]];
  }
  function inPlane(n) { // n hướng đều nhau trong mặt phẳng màn hình, bắt đầu từ phía trên
    return Array.from({ length: n }, (_, k) => {
      const a = (90 + (k * 360) / n) * DEG;
      return [Math.cos(a), Math.sin(a), 0];
    });
  }
  function sphere(n) { // phân bố đều trên mặt cầu (Fibonacci) cho số phối tử lớn
    return Array.from({ length: n }, (_, k) => {
      const y = 1 - (2 * (k + 0.5)) / n;
      const r = Math.sqrt(1 - y * y);
      const a = k * Math.PI * (3 - Math.sqrt(5));
      return [r * Math.cos(a), y, r * Math.sin(a)];
    });
  }

  // Danh sách hình dạng cho ô chọn ở S10. "angle" là góc liên kết danh nghĩa.
  const SHAPES = [
    { key: 'linear',               label: 'Thẳng',                ligands: 2, angle: 180 },
    { key: 'bent',                 label: 'Gấp khúc',             ligands: 2, angle: 104.5 },
    { key: 'trigonal-planar',      label: 'Tam giác phẳng',       ligands: 3, angle: 120 },
    { key: 'trigonal-pyramidal',   label: 'Chóp tam giác',        ligands: 3, angle: 107 },
    { key: 'tetrahedral',          label: 'Tứ diện',              ligands: 4, angle: 109.5 },
    { key: 'square-planar',        label: 'Vuông phẳng',          ligands: 4, angle: 90 },
    { key: 'trigonal-bipyramidal', label: 'Lưỡng chóp tam giác',  ligands: 5, angle: 90 },
    { key: 'octahedral',           label: 'Bát diện',             ligands: 6, angle: 90 }
  ];
  const SHAPE_BY_KEY = Object.fromEntries(SHAPES.map(s => [s.key, s]));

  function directions(key, angle) {
    switch (key) {
      case 'linear': return [[1, 0, 0], [-1, 0, 0]];
      case 'bent': return bent(angle || 104.5);
      case 'trigonal-planar': return inPlane(3);
      case 'trigonal-pyramidal': return cone(3, angle || 107, -1);
      case 'tetrahedral': return [[0, 1, 0], ...cone(3, 109.47, -1)];
      case 'square-planar': return [[1, 0, 0], [0, 1, 0], [-1, 0, 0], [0, -1, 0]];
      case 'trigonal-bipyramidal': return [[0, 1, 0], [0, -1, 0], ...cone(3, 120, 1, 90)];
      case 'octahedral': return [[0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]];
      default: return null;
    }
  }

  const normalizeText = text => String(text || '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D')
    .toLowerCase().trim();

  /** "Gấp khúc" / "bent" / "Tứ diện" → khóa hình dạng; không nhận ra → null. */
  function shapeKeyFromLabel(label) {
    const text = normalizeText(label);
    if (!text) return null;
    if (SHAPE_BY_KEY[text]) return text;
    const rules = [
      ['luong chop', 'trigonal-bipyramidal'], ['bat dien', 'octahedral'], ['vuong phang', 'square-planar'],
      ['tu dien', 'tetrahedral'], ['chop', 'trigonal-pyramidal'], ['tam giac', 'trigonal-planar'],
      ['gap khuc', 'bent'], ['goc', 'bent'], ['thang', 'linear'],
      ['bipyramid', 'trigonal-bipyramidal'], ['octahedral', 'octahedral'], ['square', 'square-planar'],
      ['tetrahedral', 'tetrahedral'], ['pyramid', 'trigonal-pyramidal'], ['planar', 'trigonal-planar'],
      ['bent', 'bent'], ['linear', 'linear']
    ];
    const hit = rules.find(([word]) => text.includes(word));
    return hit ? hit[1] : null;
  }

  /** Chọn hình học theo số phối tử n và số cặp electron tự do lp (thuyết VSEPR). */
  function geometryFor(n, lp) {
    const sn = n + lp;
    if (n === 2) {
      if (sn === 2 || sn === 5) return { key: 'linear', angle: 180 };
      return { key: 'bent', angle: sn === 3 ? 119 : 104.5 };
    }
    if (n === 3) return sn === 4 ? { key: 'trigonal-pyramidal', angle: 107 } : { key: 'trigonal-planar', angle: 120 };
    if (n === 4) return sn === 6 ? { key: 'square-planar', angle: 90 } : { key: 'tetrahedral', angle: 109.5 };
    if (n === 5) return { key: 'trigonal-bipyramidal', angle: 90 };
    if (n === 6) return { key: 'octahedral', angle: 90 };
    return { key: null, angle: null };
  }

  /* ------------------------------------------------------------------ */
  /* 3. Chuẩn hóa và đồ thị phân tử                                      */
  /* ------------------------------------------------------------------ */
  function normalize(molecule) {
    const m = molecule && typeof molecule === 'object' ? molecule : {};
    return {
      ...m,
      atoms: Array.isArray(m.atoms) ? m.atoms.filter(a => a && a.symbol != null).map(a => ({ ...a, symbol: String(a.symbol).trim() })) : [],
      bonds: Array.isArray(m.bonds) ? m.bonds.filter(Boolean).map(b => ({ ...b, order: Number(b.order) || 1 })) : []
    };
  }

  function buildGraph(molecule) {
    const byId = new Map(molecule.atoms.map(atom => [String(atom.id), { atom, neighbors: [], orderSum: 0 }]));
    molecule.bonds.forEach(bond => {
      const a = byId.get(String(bond.from));
      const b = byId.get(String(bond.to));
      if (!a || !b || a === b) return;
      a.neighbors.push({ id: String(bond.to), order: bond.order });
      b.neighbors.push({ id: String(bond.from), order: bond.order });
      a.orderSum += bond.order;
      b.orderSum += bond.order;
    });
    return byId;
  }

  function lonePairs(node) {
    const ve = elementOf(node.atom.symbol).ve;
    return ve == null ? 0 : Math.max(0, Math.floor((ve - node.orderSum) / 2));
  }

  /* ------------------------------------------------------------------ */
  /* 4. Vector 3D                                                         */
  /* ------------------------------------------------------------------ */
  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const scale = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const length = a => Math.sqrt(dot(a, a));
  const unit = a => { const l = length(a) || 1; return scale(a, 1 / l); };

  /** Hàm xoay đưa vector from về hướng to (công thức Rodrigues). */
  function alignRotation(from, to) {
    const a = unit(from);
    const b = unit(to);
    const c = dot(a, b);
    if (c > 0.9999) return v => v;
    let axis = cross(a, b);
    let angle = Math.acos(Math.max(-1, Math.min(1, c)));
    if (length(axis) < 1e-6) { // ngược chiều: xoay 180° quanh một trục vuông góc
      axis = Math.abs(a[0]) < 0.9 ? cross(a, [1, 0, 0]) : cross(a, [0, 1, 0]);
      angle = Math.PI;
    }
    const k = unit(axis);
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return v => add(add(scale(v, cos), scale(cross(k, v), sin)), scale(k, dot(k, v) * (1 - cos)));
  }

  /* ------------------------------------------------------------------ */
  /* 5. Dựng tọa độ                                                      */
  /* ------------------------------------------------------------------ */
  const atomRadius = symbol => 0.3 + elementOf(symbol).r / 200;
  const bondLength = (a, b, order) => ((elementOf(a).r + elementOf(b).r) / 100) * 1.9 * (1 - 0.07 * (order - 1));

  function hasCoordinates(atom) {
    return Number.isFinite(Number(atom.x)) && Number.isFinite(Number(atom.y)) && atom.x !== null && atom.y !== null;
  }

  /**
   * Trả về { positions: Map(id → [x,y,z]), centerId, shapeKey, angle }.
   * - Mọi nguyên tử có x, y → dùng tọa độ lưu sẵn (z mặc định 0).
   * - Ngược lại: nguyên tử nhiều liên kết nhất làm tâm, hướng theo "shape" (nếu khớp số liên kết)
   *   hoặc theo VSEPR; các nguyên tử còn lại dựng lan dần theo VSEPR của từng nguyên tử.
   */
  function layout(molecule) {
    const graph = buildGraph(molecule);
    const positions = new Map();
    if (!graph.size) return { positions, centerId: null, shapeKey: null, angle: null };

    if (molecule.atoms.every(hasCoordinates)) {
      molecule.atoms.forEach(a => positions.set(String(a.id), [Number(a.x), Number(a.y), Number(a.z) || 0]));
      return finish(positions, null, null, null);
    }

    const nodes = [...graph.entries()];
    const rank = ([, node]) => node.neighbors.length * 10 + (node.atom.symbol === 'H' ? 0 : 1);
    const unplaced = new Set(graph.keys());
    let rootInfo = null;
    let offsetX = 0;

    while (unplaced.size) {
      // Mỗi thành phần liên thông dựng riêng, đặt cạnh nhau theo trục x.
      const [rootId, root] = nodes.filter(([id]) => unplaced.has(id)).sort((a, b) => rank(b) - rank(a))[0];
      const local = new Map([[rootId, [0, 0, 0]]]);
      unplaced.delete(rootId);

      let geom = geometryFor(root.neighbors.length, lonePairs(root));
      const declared = shapeKeyFromLabel(molecule.shape);
      if (!rootInfo && declared && SHAPE_BY_KEY[declared].ligands === root.neighbors.length) {
        const angle = declared === 'bent' && geom.key === 'bent' ? geom.angle : SHAPE_BY_KEY[declared].angle;
        geom = { key: declared, angle };
      }
      if (!rootInfo) rootInfo = { centerId: root.neighbors.length >= 2 ? rootId : null, ...geom };

      const rootDirs = root.neighbors.length === 1 ? [[1, 0, 0]] : directions(geom.key, geom.angle) || sphere(root.neighbors.length);
      const queue = [];
      sortNeighbors(root.neighbors, graph).forEach((nb, i) => {
        if (local.has(nb.id)) return;
        const dir = rootDirs[i] || sphere(root.neighbors.length)[i];
        local.set(nb.id, scale(unit(dir), bondLength(root.atom.symbol, graph.get(nb.id).atom.symbol, nb.order)));
        unplaced.delete(nb.id);
        queue.push([nb.id, rootId]);
      });

      while (queue.length) {
        const [id, parentId] = queue.shift();
        const node = graph.get(id);
        const kids = sortNeighbors(node.neighbors.filter(nb => nb.id !== parentId && !local.has(nb.id)), graph);
        if (!kids.length) continue;
        const total = node.neighbors.length;
        const g = geometryFor(total, lonePairs(node));
        const template = (total === 2 && !g.key ? null : directions(g.key, g.angle)) || sphere(total);
        const toParent = sub(local.get(parentId), local.get(id));
        const rotate = alignRotation(template[0], toParent);
        kids.forEach((nb, i) => {
          const dir = rotate(template[i + 1] || template[template.length - 1]);
          const pos = add(local.get(id), scale(unit(dir), bondLength(node.atom.symbol, graph.get(nb.id).atom.symbol, nb.order)));
          local.set(nb.id, pos);
          unplaced.delete(nb.id);
          queue.push([nb.id, id]);
        });
      }

      // Đặt thành phần này bên phải các thành phần trước.
      const xs = [...local.values()].map(p => p[0]);
      const shift = offsetX - Math.min(...xs) + (offsetX ? 1.2 : 0);
      local.forEach((p, id) => positions.set(id, [p[0] + shift, p[1], p[2]]));
      offsetX = Math.max(...xs) + shift + 1.2;
    }
    return finish(positions, rootInfo.centerId, rootInfo.key, rootInfo.angle);
  }

  // Nguyên tử nặng nhận các hướng đầu tiên để mạch chính nằm gọn trong mặt phẳng nhìn.
  function sortNeighbors(list, graph) {
    return [...list].sort((a, b) => (graph.get(a.id).atom.symbol === 'H') - (graph.get(b.id).atom.symbol === 'H'));
  }

  function finish(positions, centerId, shapeKey, angle) {
    const pts = [...positions.values()];
    const center = scale(pts.reduce(add, [0, 0, 0]), 1 / (pts.length || 1));
    positions.forEach((p, id) => positions.set(id, sub(p, center)));
    return { positions, centerId, shapeKey, angle };
  }

  /* ------------------------------------------------------------------ */
  /* 6. Công thức, thống kê, kiểm tra hóa trị                            */
  /* ------------------------------------------------------------------ */
  const SUBSCRIPT = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9' };

  /** "Ca(OH)2" / "H₂O" → { Ca: 1, O: 2, H: 2 }. Trả về null nếu không đọc được. */
  function parseFormula(formula) {
    const text = String(formula || '').replace(/[₀-₉]/g, ch => SUBSCRIPT[ch]).replace(/\s+/g, '');
    if (!text) return null;
    const stack = [{}];
    const re = /([A-Z][a-z]?)(\d*)|(\()|(\))(\d*)|(.)/g;
    let m;
    while ((m = re.exec(text))) {
      if (m[1]) { const top = stack[stack.length - 1]; top[m[1]] = (top[m[1]] || 0) + Number(m[2] || 1); }
      else if (m[3]) stack.push({});
      else if (m[4]) {
        if (stack.length < 2) return null;
        const group = stack.pop();
        const top = stack[stack.length - 1];
        Object.entries(group).forEach(([el, n]) => { top[el] = (top[el] || 0) + n * Number(m[5] || 1); });
      } else return null;
    }
    return stack.length === 1 ? stack[0] : null;
  }

  function countAtoms(molecule) {
    return normalize(molecule).atoms.reduce((acc, a) => ((acc[a.symbol] = (acc[a.symbol] || 0) + 1), acc), {});
  }

  /** Công thức theo hệ Hill: C, H trước rồi theo bảng chữ cái; không có C thì theo bảng chữ cái. */
  function hillOrder(counts) {
    const symbols = Object.keys(counts).sort();
    return counts.C ? ['C', 'H', ...symbols.filter(s => s !== 'C' && s !== 'H')].filter(s => counts[s]) : symbols;
  }
  function formula(molecule) {
    const counts = countAtoms(molecule);
    return hillOrder(counts).map(s => s + (counts[s] > 1 ? counts[s] : '')).join('');
  }

  /** Công thức để hiển thị: giữ "formula" đã lưu (NH3, H2O…) nếu khớp với nguyên tử, không thì theo Hill. */
  function displayFormula(molecule) {
    const m = normalize(molecule);
    const declared = m.formula && parseFormula(m.formula);
    const actual = countAtoms(m);
    const same = declared && Object.keys({ ...declared, ...actual }).every(s => (declared[s] || 0) === (actual[s] || 0));
    return same ? String(m.formula) : formula(m);
  }

  /** "H2O" → "H<sub>2</sub>O" (để hiển thị). */
  function formulaHTML(text) {
    return escapeHTML(text).replace(/(\d+)/g, '<sub>$1</sub>');
  }

  function stats(molecule) {
    const m = normalize(molecule);
    const bonds = { 1: 0, 2: 0, 3: 0 };
    m.bonds.forEach(b => { if (bonds[b.order] !== undefined) bonds[b.order] += 1; });
    return { atomCount: m.atoms.length, bondCount: m.bonds.length, bonds, elements: countAtoms(m) };
  }

  const joinVi = list => list.length <= 1 ? list.join('') : list.slice(0, -1).join(', ') + ' và ' + list[list.length - 1];
  const atomLabel = atom => atom.symbol + '#' + atom.id;

  /**
   * Kiểm tra mô hình. Trả về { valid, errors[], warnings[], message }.
   * errors: lỗi cấu trúc hoặc sai hóa trị (không cho lưu). warnings: nhắc nhở (vẫn lưu được).
   */
  function validate(molecule) {
    const m = normalize(molecule);
    const errors = [];
    const warnings = [];
    if (!m.atoms.length) errors.push('Mô hình chưa có nguyên tử nào.');

    const ids = new Set();
    m.atoms.forEach(atom => {
      const key = String(atom.id);
      if (atom.id == null || ids.has(key)) errors.push('Mã nguyên tử ' + (atom.id ?? '(trống)') + ' bị thiếu hoặc trùng.');
      ids.add(key);
      if (!/^[A-Z][a-z]?$/.test(atom.symbol)) errors.push('Ký hiệu "' + atom.symbol + '" không hợp lệ.');
    });

    const pairs = new Set();
    m.bonds.forEach(bond => {
      const name = bond.from + '–' + bond.to;
      if (!ids.has(String(bond.from)) || !ids.has(String(bond.to))) errors.push('Liên kết ' + name + ' trỏ tới nguyên tử không tồn tại.');
      if (String(bond.from) === String(bond.to)) errors.push('Liên kết ' + name + ' nối một nguyên tử với chính nó.');
      if (![1, 2, 3].includes(bond.order)) errors.push('Liên kết ' + name + ' có bậc ' + bond.order + ', chỉ dùng 1, 2 hoặc 3.');
      const pair = [String(bond.from), String(bond.to)].sort().join('|');
      if (pairs.has(pair)) errors.push('Liên kết ' + name + ' bị khai báo hai lần.');
      pairs.add(pair);
    });

    const graph = buildGraph(m);
    const okSymbols = new Set();
    const unknown = new Set();
    graph.forEach(node => {
      const { valence } = elementOf(node.atom.symbol);
      if (!valence) { unknown.add(node.atom.symbol); return; }
      if (valence.includes(node.orderSum)) { okSymbols.add(node.atom.symbol); return; }
      const max = Math.max(...valence);
      if (node.orderSum > max) errors.push(atomLabel(node.atom) + ' vượt hóa trị: đang có ' + node.orderSum + ' liên kết, tối đa ' + max + '.');
      else errors.push(atomLabel(node.atom) + ' chưa đủ hóa trị: đang có ' + node.orderSum + ', cần ' + valence.filter(v => v > node.orderSum).join(' hoặc ') + '.');
    });
    if (unknown.size) warnings.push('Chưa có dữ liệu hóa trị của ' + joinVi([...unknown]) + ', bỏ qua kiểm tra.');

    if (graph.size > 1) { // kiểm tra liên thông
      const seen = new Set();
      const stack = [graph.keys().next().value];
      while (stack.length) {
        const id = stack.pop();
        if (seen.has(id)) continue;
        seen.add(id);
        graph.get(id).neighbors.forEach(nb => stack.push(nb.id));
      }
      if (seen.size < graph.size) warnings.push('Có ' + (graph.size - seen.size) + ' nguyên tử chưa nối với phần còn lại.');
    }

    if (m.formula) {
      const declared = parseFormula(m.formula);
      const actual = countAtoms(m);
      const same = declared && Object.keys({ ...declared, ...actual }).every(s => (declared[s] || 0) === (actual[s] || 0));
      if (!same) warnings.push('Công thức "' + m.formula + '" không khớp với các nguyên tử đã vẽ (' + (formula(m) || 'trống') + ').');
    }

    const valid = errors.length === 0;
    // Kể nguyên tố theo thứ tự trong công thức hiển thị (H2O → "H và O", NH3 → "N và H").
    const order = Object.keys(parseFormula(displayFormula(m)) || {});
    const message = valid
      ? (okSymbols.size ? 'Đúng hóa trị của ' + joinVi(order.filter(s => okSymbols.has(s))) : 'Mô hình hợp lệ')
      : errors[0];
    return { valid, errors, warnings, message };
  }

  /** Đoán hình dạng theo VSEPR cho nguyên tử trung tâm. Trả về { key, label, angle } hoặc null. */
  function inferShape(molecule) {
    const m = normalize(molecule);
    const graph = buildGraph(m);
    const center = [...graph.values()].sort((a, b) => b.neighbors.length - a.neighbors.length)[0];
    // Phân tử hai nguyên tử luôn thẳng nhưng không có góc liên kết.
    if (!center || center.neighbors.length < 2) return center && center.neighbors.length === 1 ? { key: 'linear', label: 'Thẳng', angle: null } : null;
    const g = geometryFor(center.neighbors.length, lonePairs(center));
    return g.key ? { key: g.key, label: SHAPE_BY_KEY[g.key].label, angle: g.angle } : null;
  }

  /* ------------------------------------------------------------------ */
  /* 7. Thao tác soạn thảo (hàm thuần, trả về phân tử mới) – cho S10      */
  /* ------------------------------------------------------------------ */
  const nextId = list => list.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;
  const stripCoordinates = atoms => atoms.map(({ x, y, z, ...rest }) => rest);

  function addAtom(molecule, symbol, { bondTo = null, order = 1 } = {}) {
    const m = normalize(molecule);
    const id = nextId(m.atoms);
    const atoms = [...stripCoordinates(m.atoms), { id, symbol }];
    const bonds = bondTo != null ? [...m.bonds, { from: bondTo, to: id, order }] : m.bonds;
    return { ...m, atoms, bonds };
  }

  function removeAtom(molecule, atomId) {
    const m = normalize(molecule);
    const key = String(atomId);
    return {
      ...m,
      atoms: stripCoordinates(m.atoms.filter(a => String(a.id) !== key)),
      bonds: m.bonds.filter(b => String(b.from) !== key && String(b.to) !== key)
    };
  }

  /** Đặt bậc liên kết giữa hai nguyên tử; order = 0 để xóa liên kết. */
  function setBond(molecule, from, to, order) {
    const m = normalize(molecule);
    const same = b => [String(b.from), String(b.to)].sort().join('|') === [String(from), String(to)].sort().join('|');
    const rest = m.bonds.filter(b => !same(b));
    return { ...m, atoms: stripCoordinates(m.atoms), bonds: order ? [...rest, { from, to, order }] : rest };
  }

  function changeElement(molecule, atomId, symbol) {
    const m = normalize(molecule);
    return { ...m, atoms: m.atoms.map(a => (String(a.id) === String(atomId) ? { ...a, symbol } : a)) };
  }

  /* ------------------------------------------------------------------ */
  /* 8. Chiếu 3D → 2D và dựng mã SVG                                      */
  /* ------------------------------------------------------------------ */
  const VIEW_W = 600;
  const VIEW_H = 400;
  const DEFAULT_VIEW = { yaw: -20, pitch: 12, zoom: 1 };

  function escapeHTML(text) {
    return String(text).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }
  const fmt = (n, digits = 1) => Number(n).toLocaleString('vi-VN', { maximumFractionDigits: digits });

  function project(scene, view) {
    const cy = Math.cos(view.yaw * DEG), sy = Math.sin(view.yaw * DEG);
    const cp = Math.cos(view.pitch * DEG), sp = Math.sin(view.pitch * DEG);
    let extent = 0.8;
    scene.positions.forEach((p, id) => {
      extent = Math.max(extent, length(p) + atomRadius(scene.atoms.get(id).symbol));
    });
    // Hình cầu bán kính "extent" (đã gồm bán kính quả cầu) nhân hệ số phối cảnh tối đa 1,12
    // phải nằm gọn trong chiều cao khung, để xoay theo hướng nào cũng không bị cắt mép.
    const fit = ((Math.min(VIEW_W, VIEW_H) / 2 - 12) / (extent * 1.12)) * view.zoom;
    const out = new Map();
    scene.positions.forEach((p, id) => {
      const x1 = p[0] * cy + p[2] * sy;
      const z1 = -p[0] * sy + p[2] * cy;
      const y2 = p[1] * cp - z1 * sp;
      const z2 = p[1] * sp + z1 * cp;
      const persp = 1 + (z2 / extent) * 0.12; // gần lớn hơn, xa nhỏ hơn
      out.set(id, { x: x1 * fit * persp, y: -y2 * fit * persp, z: z2, s: fit * persp });
    });
    return out;
  }

  function bondLines(p1, p2, order, unitPx) {
    const dx = p2.x - p1.x, dy = p2.y - p1.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len;
    const gap = Math.max(5, unitPx * 0.15);
    const offsets = order === 3 ? [-gap, 0, gap] : order === 2 ? [-gap / 2, gap / 2] : [0];
    return offsets.map(o => [p1.x + nx * o, p1.y + ny * o, p2.x + nx * o, p2.y + ny * o]);
  }

  function angleArc(scene, pts) {
    const center = scene.centerId && pts.get(scene.centerId);
    if (!center || !scene.angle) return '';
    const ligands = scene.graph.get(scene.centerId).neighbors.map(nb => pts.get(nb.id)).filter(Boolean);
    if (ligands.length < 2) return '';
    // Chọn cặp phối tử gần mặt phẳng nhìn nhất để cung góc dễ đọc.
    const [a, b] = [...ligands].sort((p, q) => Math.abs(p.z - center.z) - Math.abs(q.z - center.z));
    const a1 = Math.atan2(a.y - center.y, a.x - center.x);
    let delta = Math.atan2(b.y - center.y, b.x - center.x) - a1;
    delta = Math.atan2(Math.sin(delta), Math.cos(delta));
    const r = atomRadius(scene.atoms.get(scene.centerId).symbol) * center.s + 26;
    const p = t => [center.x + r * Math.cos(t), center.y + r * Math.sin(t)];
    const [x1, y1] = p(a1);
    const [x2, y2] = p(a1 + delta);
    const mid = a1 + delta / 2;
    const tx = center.x + (r + 22) * Math.cos(mid);
    const ty = center.y + (r + 22) * Math.sin(mid);
    return '<g class="mol-angle" aria-hidden="true">' +
      '<path d="M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' A' + r.toFixed(1) + ' ' + r.toFixed(1) + ' 0 0 ' + (delta > 0 ? 1 : 0) + ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '"/>' +
      '<text x="' + tx.toFixed(1) + '" y="' + (ty + 6).toFixed(1) + '" text-anchor="middle">' + fmt(scene.angle) + '°</text></g>';
  }

  /** Dựng phần thân SVG (defs + bond + atom), sắp xếp theo độ sâu để vật gần che vật xa. */
  function buildMarkup(scene, view, opts, uid, selectedId) {
    const pts = project(scene, view);
    const items = [];
    scene.bonds.forEach((bond, index) => {
      const p1 = pts.get(String(bond.from)), p2 = pts.get(String(bond.to));
      if (!p1 || !p2) return;
      const unitPx = (p1.s + p2.s) / 2;
      const lines = bondLines(p1, p2, bond.order, unitPx);
      const width = (bond.order === 1 ? 0.17 : 0.1) * unitPx;
      // Chia liên kết làm hai nửa, mỗi nửa nằm ngay sau nguyên tử của nó,
      // để quả cầu luôn che phần que đi vào nó (không đè lên ký hiệu).
      [[0, 0.5, p1], [0.5, 1, p2]].forEach(([t0, t1, owner]) => {
        const d = lines.map(l => {
          const x0 = l[0] + (l[2] - l[0]) * t0, y0 = l[1] + (l[3] - l[1]) * t0;
          const x1 = l[0] + (l[2] - l[0]) * t1, y1 = l[1] + (l[3] - l[1]) * t1;
          return 'M' + x0.toFixed(1) + ' ' + y0.toFixed(1) + 'L' + x1.toFixed(1) + ' ' + y1.toFixed(1);
        }).join('');
        items.push({
          z: owner.z - 0.001,
          svg: '<g class="mol-bond" data-bond-index="' + index + '"><path d="' + d + '" stroke-width="' + width.toFixed(1) + '"/>' +
            '<path class="mol-bond-shine" d="' + d + '" stroke-width="' + (width * 0.35).toFixed(1) + '"/></g>'
        });
      });
    });
    scene.atoms.forEach((atom, id) => {
      const p = pts.get(id);
      if (!p) return;
      const el = elementOf(atom.symbol);
      const r = atomRadius(atom.symbol) * p.s;
      const selected = selectedId != null && String(selectedId) === id;
      items.push({
        z: p.z,
        svg: '<g class="mol-atom' + (selected ? ' is-selected' : '') + '" data-atom-id="' + escapeHTML(id) + '" transform="translate(' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ')">' +
          '<circle class="mol-atom-ring" r="' + (r + 5).toFixed(1) + '"/>' +
          '<circle r="' + r.toFixed(1) + '" style="fill:' + el.color + '"' + (el.outline ? ' class="mol-atom-outline"' : '') + '/>' +
          '<circle r="' + r.toFixed(1) + '" fill="url(#' + uid + '-shade)" pointer-events="none"/>' +
          (opts.labels ? '<text y="' + (r * 0.36).toFixed(1) + '" font-size="' + Math.max(11, r * 0.95).toFixed(1) + '" style="fill:' + el.text + '">' + escapeHTML(atom.symbol) + '</text>' : '') +
          '</g>'
      });
    });
    items.sort((a, b) => a.z - b.z);
    const defs = '<defs><radialGradient id="' + uid + '-shade" cx=".36" cy=".3" r=".75">' +
      '<stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".3" stop-color="#fff" stop-opacity=".12"/>' +
      '<stop offset=".72" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/>' +
      '</radialGradient></defs>';
    return defs + items.map(i => i.svg).join('') + (opts.angles ? angleArc(scene, pts) : '');
  }

  function createScene(molecule) {
    const m = normalize(molecule);
    const graph = buildGraph(m);
    const placed = layout(m);
    return {
      molecule: m,
      graph,
      atoms: new Map(m.atoms.map(a => [String(a.id), a])),
      bonds: m.bonds.filter(b => graph.has(String(b.from)) && graph.has(String(b.to)) && String(b.from) !== String(b.to)),
      ...placed
    };
  }

  function describe(scene) {
    const m = scene.molecule;
    const s = stats(m);
    const shape = m.shape || (scene.shapeKey && SHAPE_BY_KEY[scene.shapeKey].label);
    return [m.name || 'Mô hình phân tử', m.formula || formula(m), shape, s.atomCount + ' nguyên tử', s.bondCount + ' liên kết']
      .filter(Boolean).join(', ');
  }

  /** Xuất SVG tĩnh (chuỗi) để làm ảnh thu nhỏ hoặc chèn vào bài giảng. */
  function toSVG(molecule, options = {}) {
    const opts = { labels: true, angles: false, width: VIEW_W, height: VIEW_H, ...options };
    const scene = createScene(molecule);
    const uid = 'mol-export-' + Math.random().toString(36).slice(2, 8);
    return '<svg xmlns="http://www.w3.org/2000/svg" class="mol-svg" viewBox="' + (-VIEW_W / 2) + ' ' + (-VIEW_H / 2) + ' ' + VIEW_W + ' ' + VIEW_H + '"' +
      ' width="' + opts.width + '" height="' + opts.height + '" role="img" aria-label="' + escapeHTML(describe(scene)) + '">' +
      '<style>.mol-bond path{stroke:#94a3b8;stroke-linecap:round;fill:none}.mol-bond-shine{stroke:#fff!important;opacity:.45}' +
      '.mol-atom text{font-family:Arial,sans-serif;font-weight:700;text-anchor:middle}.mol-atom-outline{stroke:#64748b;stroke-width:1.5}' +
      '.mol-atom-ring{fill:none}.mol-angle path{fill:none;stroke:#2563eb;stroke-width:2;stroke-dasharray:4 4}' +
      '.mol-angle text{fill:#2563eb;font:700 16px Arial,sans-serif}</style>' +
      buildMarkup(scene, { ...DEFAULT_VIEW, ...options.view }, opts, uid, null) + '</svg>';
  }

  /* ------------------------------------------------------------------ */
  /* 9. Thành phần xem tương tác                                          */
  /* ------------------------------------------------------------------ */
  let instanceCount = 0;
  const DEFAULTS = {
    elements: [],          // mảng elements từ API để hiện tên, số hiệu, nguyên tử khối trong chú thích
    interactive: true,     // kéo để xoay, phím mũi tên, nút phóng to
    toolbar: true,
    legend: true,
    labels: true,
    angles: true,          // cung góc liên kết quanh nguyên tử trung tâm
    selectable: false,     // bấm nguyên tử để chọn (dùng ở S10)
    emptyText: 'Chưa có nguyên tử nào. Chọn một nguyên tố để bắt đầu vẽ.',
    onAtomClick: null,     // (atom, event) => {}
    onCanvasClick: null,   // (event) => {}
    view: null             // { yaw, pitch, zoom }
  };

  function render(target, molecule, options = {}) {
    const root = typeof target === 'string' ? document.querySelector(target) : target;
    if (!root) throw new Error('Không tìm thấy vùng vẽ mô hình phân tử.');
    if (root.chemMoleculeView) root.chemMoleculeView.destroy(); // vẽ lại vào cùng vùng: gỡ khung cũ
    const opts = { ...DEFAULTS, ...options };
    const uid = 'mol' + (++instanceCount);
    const reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const state = {
      scene: null,
      view: { ...DEFAULT_VIEW, ...opts.view },
      selected: null,
      spinning: false,
      frame: 0,
      drag: null
    };

    root.classList.add('mol-viewer');
    root.innerHTML =
      '<div class="mol-stage">' +
        '<svg class="mol-svg" viewBox="' + (-VIEW_W / 2) + ' ' + (-VIEW_H / 2) + ' ' + VIEW_W + ' ' + VIEW_H + '" role="img"' +
          (opts.interactive ? ' tabindex="0" aria-describedby="' + uid + '-hint"' : '') + '></svg>' +
        '<p class="mol-state" hidden></p>' +
        '<div class="mol-tooltip" role="tooltip" hidden></div>' +
        (opts.interactive ? '<p class="mol-hint" id="' + uid + '-hint">Kéo để xoay · phím mũi tên để xoay · + / − để phóng to</p>' : '') +
      '</div>' +
      (opts.toolbar && opts.interactive ?
        '<div class="mol-toolbar" role="toolbar" aria-label="Điều khiển mô hình">' +
          '<button type="button" data-act="zoom-out" aria-label="Thu nhỏ">−</button>' +
          '<output class="mol-zoom" aria-live="polite">100%</output>' +
          '<button type="button" data-act="zoom-in" aria-label="Phóng to">+</button>' +
          '<button type="button" data-act="reset">Đặt lại</button>' +
          '<button type="button" data-act="spin" aria-pressed="false">Tự xoay</button>' +
        '</div>' : '') +
      (opts.legend ? '<ul class="mol-legend" aria-label="Chú thích nguyên tố"></ul>' : '');

    const svg = root.querySelector('.mol-svg');
    const stateBox = root.querySelector('.mol-state');
    const tooltip = root.querySelector('.mol-tooltip');
    const zoomOut = root.querySelector('.mol-zoom');
    const legend = root.querySelector('.mol-legend');
    const elementData = new Map((opts.elements || []).map(e => [e.symbol, e]));

    function info(symbol) {
      const base = elementOf(symbol);
      const api = elementData.get(symbol) || {};
      return {
        symbol,
        vi: base.vi,
        name: api.name || base.name || symbol,
        number: api.atomicNumber ?? base.z,
        mass: api.atomicMass
      };
    }

    function draw() {
      const scene = state.scene;
      const empty = !scene || !scene.atoms.size;
      svg.hidden = empty;
      stateBox.hidden = !empty;
      if (empty) {
        stateBox.className = 'mol-state empty-state';
        stateBox.textContent = opts.emptyText;
        return;
      }
      svg.innerHTML = buildMarkup(scene, state.view, opts, uid, state.selected);
      svg.setAttribute('aria-label', describe(scene));
      if (zoomOut) zoomOut.textContent = Math.round(state.view.zoom * 100) + '%';
    }

    function drawLegend() {
      if (!legend) return;
      const counts = state.scene ? countAtoms(state.scene.molecule) : {};
      legend.innerHTML = Object.keys(counts).map(symbol => {
        const el = elementOf(symbol);
        const i = info(symbol);
        return '<li><span class="mol-dot' + (el.outline ? ' mol-atom-outline' : '') + '" style="background:' + el.color + '"></span>' +
          escapeHTML(i.vi || i.name) + ' (' + escapeHTML(symbol) + ') × ' + counts[symbol] + '</li>';
      }).join('');
    }

    function showError(message) {
      svg.hidden = true;
      stateBox.hidden = false;
      stateBox.className = 'mol-state error-message';
      stateBox.setAttribute('role', 'alert');
      stateBox.textContent = message;
    }

    function setMolecule(next) {
      try {
        state.scene = createScene(next);
        stateBox.removeAttribute('role');
        if (state.selected != null && !state.scene.atoms.has(String(state.selected))) state.selected = null;
        draw();
        drawLegend();
      } catch (error) {
        console.error('[ChemMolecule]', error);
        showError('Không vẽ được mô hình phân tử từ dữ liệu này.');
      }
    }

    /* ---- Chú thích khi rê chuột / chạm ---- */
    function showTooltip(atomId, clientX, clientY) {
      const atom = state.scene && state.scene.atoms.get(atomId);
      if (!atom) return hideTooltip();
      const i = info(atom.symbol);
      const node = state.scene.graph.get(atomId);
      const lines = [
        '<strong>' + escapeHTML(atom.symbol) + ' · ' + escapeHTML(i.vi ? i.vi + ' (' + i.name + ')' : i.name) + '</strong>',
        i.number ? 'Số hiệu: ' + i.number : '',
        i.mass ? 'Nguyên tử khối: ' + fmt(i.mass, 3) + ' u' : '',
        node.neighbors.length + ' liên kết · tổng bậc ' + node.orderSum
      ].filter(Boolean);
      tooltip.innerHTML = lines.join('<br>');
      tooltip.hidden = false;
      const box = root.querySelector('.mol-stage').getBoundingClientRect();
      const x = Math.min(Math.max(clientX - box.left + 14, 8), box.width - tooltip.offsetWidth - 8);
      const y = Math.max(clientY - box.top - tooltip.offsetHeight - 12, 8);
      tooltip.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    }
    function hideTooltip() { tooltip.hidden = true; }

    /* ---- Điều khiển góc nhìn ---- */
    function setView(change) {
      const v = { ...state.view, ...change };
      v.pitch = Math.max(-89, Math.min(89, v.pitch));
      v.zoom = Math.max(0.4, Math.min(2.5, Math.round(v.zoom * 100) / 100));
      state.view = v;
      draw();
    }
    function setSpin(on) {
      state.spinning = on;
      const btn = root.querySelector('[data-act="spin"]');
      if (btn) btn.setAttribute('aria-pressed', String(on));
      cancelAnimationFrame(state.frame);
      if (!on) return;
      let last = performance.now();
      const step = now => {
        setView({ yaw: state.view.yaw + (now - last) * 0.03 });
        last = now;
        state.frame = requestAnimationFrame(step);
      };
      state.frame = requestAnimationFrame(step);
    }

    const onToolbar = event => {
      const act = event.target.closest('[data-act]');
      if (!act) return;
      if (act.dataset.act === 'zoom-in') setView({ zoom: state.view.zoom + 0.15 });
      if (act.dataset.act === 'zoom-out') setView({ zoom: state.view.zoom - 0.15 });
      if (act.dataset.act === 'reset') { setSpin(false); setView({ ...DEFAULT_VIEW, ...opts.view }); }
      if (act.dataset.act === 'spin') setSpin(!state.spinning);
    };

    const onPointerDown = event => {
      if (!opts.interactive || event.button > 0) return;
      setSpin(false);
      state.drag = { x: event.clientX, y: event.clientY, yaw: state.view.yaw, pitch: state.view.pitch, moved: false };
      svg.setPointerCapture(event.pointerId);
    };
    const onPointerMove = event => {
      const atomEl = event.target.closest && event.target.closest('.mol-atom');
      if (state.drag) {
        const dx = event.clientX - state.drag.x;
        const dy = event.clientY - state.drag.y;
        if (Math.hypot(dx, dy) > 4) state.drag.moved = true;
        if (state.drag.moved) {
          hideTooltip();
          setView({ yaw: state.drag.yaw + dx * 0.5, pitch: state.drag.pitch + dy * 0.5 });
        }
        return;
      }
      if (atomEl) showTooltip(atomEl.dataset.atomId, event.clientX, event.clientY);
      else hideTooltip();
    };
    const onPointerUp = event => {
      const drag = state.drag;
      state.drag = null;
      if (svg.hasPointerCapture && svg.hasPointerCapture(event.pointerId)) svg.releasePointerCapture(event.pointerId);
      if (!drag || drag.moved) return;
      // Không kéo → coi là bấm. Pointer capture làm event.target là svg, nên tìm theo tọa độ.
      const hit = document.elementFromPoint(event.clientX, event.clientY);
      const atomEl = hit && hit.closest && hit.closest('.mol-atom');
      if (atomEl && root.contains(atomEl)) {
        const atom = state.scene.atoms.get(atomEl.dataset.atomId);
        if (opts.selectable) { state.selected = String(atom.id) === String(state.selected) ? null : atom.id; draw(); }
        if (event.pointerType !== 'mouse') showTooltip(atomEl.dataset.atomId, event.clientX, event.clientY);
        if (typeof opts.onAtomClick === 'function') opts.onAtomClick(atom, event);
      } else {
        hideTooltip();
        if (typeof opts.onCanvasClick === 'function') opts.onCanvasClick(event);
      }
    };
    const onKey = event => {
      const keys = {
        ArrowLeft: { yaw: state.view.yaw - 10 }, ArrowRight: { yaw: state.view.yaw + 10 },
        ArrowUp: { pitch: state.view.pitch - 10 }, ArrowDown: { pitch: state.view.pitch + 10 },
        '+': { zoom: state.view.zoom + 0.15 }, '=': { zoom: state.view.zoom + 0.15 },
        '-': { zoom: state.view.zoom - 0.15 }, '0': { ...DEFAULT_VIEW, ...opts.view }
      };
      if (!keys[event.key]) return;
      event.preventDefault();
      setSpin(false);
      setView(keys[event.key]);
    };

    if (opts.interactive) {
      svg.addEventListener('pointerdown', onPointerDown);
      svg.addEventListener('pointermove', onPointerMove);
      svg.addEventListener('pointerup', onPointerUp);
      svg.addEventListener('pointercancel', () => { state.drag = null; });
      svg.addEventListener('pointerleave', () => { if (!state.drag) hideTooltip(); });
      svg.addEventListener('keydown', onKey);
      svg.addEventListener('blur', hideTooltip);
      root.addEventListener('click', onToolbar);
      if (reduceMotion) { const spin = root.querySelector('[data-act="spin"]'); if (spin) spin.title = 'Thiết bị đang bật giảm chuyển động'; }
    }

    setMolecule(molecule);

    const controller = {
      element: root,
      update(next) { setMolecule(next); },
      select(atomId) { state.selected = atomId; draw(); },
      get selected() { return state.selected; },
      resetView() { setSpin(false); setView({ ...DEFAULT_VIEW, ...opts.view }); },
      setView,
      getView: () => ({ ...state.view }),
      /** Tọa độ đã dựng (lưu kèm atoms nếu muốn giữ nguyên hình khi mở lại). */
      getCoordinates() {
        const out = [];
        state.scene && state.scene.positions.forEach((p, id) => out.push({ id: state.scene.atoms.get(id).id, x: +p[0].toFixed(3), y: +p[1].toFixed(3), z: +p[2].toFixed(3) }));
        return out;
      },
      toSVG: () => toSVG(state.scene ? state.scene.molecule : {}, { view: state.view, angles: opts.angles }),
      destroy() {
        setSpin(false);
        root.removeEventListener('click', onToolbar);
        root.classList.remove('mol-viewer');
        root.innerHTML = '';
        if (root.chemMoleculeView === controller) delete root.chemMoleculeView;
      }
    };
    root.chemMoleculeView = controller;
    return controller;
  }

  window.ChemMolecule = {
    render,
    toSVG,
    validate,
    inferShape,
    formula,
    displayFormula,
    formulaHTML,
    parseFormula,
    stats,
    addAtom,
    removeAtom,
    setBond,
    changeElement,
    layout: molecule => layout(normalize(molecule)),
    shapeKeyFromLabel,
    SHAPES,
    ELEMENTS
  };
})();
