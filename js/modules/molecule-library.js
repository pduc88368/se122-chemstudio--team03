(() => {
  const $ = (id) => document.getElementById(id);
  const chem = window.ChemMolecule;
  const session = window.ChemSession;
  ChemLayout.mount({
    role: session?.user?.role || "guest",
    onLogout: session?.logout,
  });
  if (session?.user?.role === "student" && session.user.status === "active") {
    $("continue").href = "lesson-view.html";
    $("continue").textContent = "Vào học →";
  }
  $("theme").onclick = () => {
    const dark = document.documentElement.dataset.theme !== "dark";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    $("theme").textContent = dark ? "Chế độ sáng" : "Chế độ tối";
  };
  const text = (tag, value, cls = "") => {
    const n = document.createElement(tag);
    n.textContent = value;
    n.className = cls;
    return n;
  };
  const key = (s) =>
    String(s)
      .normalize("NFKD")
      .replace(/[\u0300-\u036f\s]/g, "")
      .toLowerCase()
      .replaceAll("đ", "d");
  const sub = (s) => s.replace(/\d/g, (d) => "₀₁₂₃₄₅₆₇₈₉"[d]);
  const aliases = {
    H2O: "water",
    CO2: "cacbon đioxit khí cacbonic",
    O2: "oxi oxy",
    CH4: "metan",
    NH3: "amoniac",
  };
  let models = [],
    elements = [],
    current,
    view,
    flat = false,
    loaded = false;
  function atomInfo(symbol) {
    const e = elements.find((x) => x.symbol === symbol);
    return [
      symbol,
      e?.name,
      e?.atomicNumber ? "Z = " + e.atomicNumber : "",
      e?.atomicMass ? e.atomicMass + " u" : "",
    ]
      .filter(Boolean)
      .join(" · ");
  }
  // Structural diagram for single-centre samples; use a ring layout for larger graphs.
  function diagram(m) {
    const stage = text("div", "", "mol-stage");
    const tip = text("div", "", "atom-tip");
    tip.hidden = true;
    tip.setAttribute("role", "tooltip");
    tip.id = "atom-tip";
    function svg(tag, attrs) {
      const n = document.createElementNS("http://www.w3.org/2000/svg", tag);
      for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
      return n;
    }
    const paper = svg("svg", {
      viewBox: "0 0 540 360",
      class: "plan",
      role: "group",
      "aria-label": "Sơ đồ liên kết của " + m.name,
    });
    const id = String;
    const degree = (a) =>
      m.bonds.filter((b) => [id(b.from), id(b.to)].includes(id(a.id))).length;
    const atoms = [...m.atoms].sort((a, b) => degree(b) - degree(a));
    const star = atoms.length > 2 && degree(atoms[0]) === atoms.length - 1;
    const points = new Map();
    const bent = star && atoms.length === 3 && key(m.shape) === "gapkhuc";
    const n = atoms.length - Number(star);
    atoms.forEach((a, i) => {
      const j = i - Number(star);
      const angle = bent
        ? ((j === 0 ? 37.75 : 142.25) * Math.PI) / 180
        : (2 * Math.PI * j) / n - (n === 2 ? 0 : Math.PI / 2);
      const x =
        j < 0 || n === 1 ? 270 : 270 + (n === 2 ? 155 : 122) * Math.cos(angle);
      const y =
        (bent ? 127 : 174) +
        (j < 0 || n === 1 ? 0 : (bent ? 155 : 122) * Math.sin(angle));
      points.set(id(a.id), [x, y]);
    });
    for (const bond of m.bonds) {
      const [x, y] = points.get(id(bond.from)),
        [u, v] = points.get(id(bond.to));
      const a = Math.atan2(v - y, u - x);
      const order = Number(bond.order) || 1;
      for (let k = 0; k < order; k++) {
        const offset = 12 * (k - (order - 1) / 2),
          dx = -Math.sin(a) * offset,
          dy = Math.cos(a) * offset;
        paper.append(
          svg("line", {
            x1: x + dx,
            y1: y + dy,
            x2: u + dx,
            y2: v + dy,
            stroke: "currentColor",
            "stroke-width": 5,
          }),
        );
      }
    }
    for (const atom of atoms) {
      const [x, y] = points.get(id(atom.id));
      const info = atomInfo(atom.symbol);
      const g = svg("g", {
        transform: "translate(" + x + " " + y + ")",
        tabindex: 0,
        role: "img",
        "aria-label": info,
      });
      const fill =
        { O: "#b91c1c", C: "#334155", N: "#1d4ed8", H: "#fff" }[atom.symbol] ||
        "#0f766e";
      const label = svg("text", {
        fill: fill === "#fff" ? "#172554" : "white",
      });
      label.textContent = atom.symbol;
      g.append(
        svg("circle", { r: 32, fill, stroke: "#94a3b8", "stroke-width": 2 }),
        label,
      );
      g.onfocus =
        g.onpointerenter =
        g.onclick =
          () => {
            tip.textContent = info;
            tip.hidden = false;
          };
      g.onblur = g.onpointerleave = () => {
        tip.hidden = true;
      };
      g.onkeydown = (e) => {
        if (e.key === "Escape") tip.hidden = true;
      };
      paper.append(g);
    }
    stage.append(paper, tip);
    return stage;
  }
  function clearView() {
    view?.destroy();
    view = null;
    $("viewer").replaceChildren();
  }
  function draw() {
    clearView();
    $("flat").setAttribute("aria-pressed", String(flat));
    $("space").setAttribute("aria-pressed", String(!flat));
    if (flat) $("viewer").append(diagram(current));
    else view = chem.render($("viewer"), current, { elements });
    $("help").textContent = flat
      ? "Mỗi nét biểu diễn một cặp electron liên kết. Chạm hoặc dùng Tab để xem nguyên tử."
      : "Kéo hoặc dùng phím mũi tên để xoay. Chạm hay trỏ vào nguyên tử để xem thông tin.";
  }
  function select(m) {
    current = m;
    $("detail").hidden = false;
    $("name").textContent = m.name;
    $("formula").textContent = sub(m.formula);
    $("geometry").textContent = m.shape;
    const s = chem.stats(m);
    $("atoms").textContent = s.atomCount;
    $("bonds").textContent =
      ["đơn", "đôi", "ba"]
        .map((name, i) => (s.bonds[i + 1] ? s.bonds[i + 1] + " " + name : ""))
        .filter(Boolean)
        .join(", ") || "Không có";
    $("elements").replaceChildren(
      ...Object.entries(s.elements).map(([symbol, count]) =>
        text("li", atomInfo(symbol) + " × " + count),
      ),
    );
    for (const b of $("models").children)
      b.setAttribute("aria-pressed", String(b.dataset.id === String(m.id)));
    draw();
  }
  function card(m) {
    const b = text("button", "");
    b.dataset.id = m.id;
    const thumb = text("span", "", "thumb");
    thumb.setAttribute("aria-hidden", "true");
    thumb.innerHTML = chem.toSVG(m, { labels: false });
    b.append(
      thumb,
      text("span", sub(m.formula), "tag"),
      text("strong", m.name),
      text("small", m.shape),
    );
    b.onclick = () => {
      select(m);
      if (matchMedia("(max-width:800px)").matches) {
        $("name").focus({ preventScroll: true });
        $("detail").scrollIntoView({ block: "start" });
      }
    };
    return b;
  }
  function filter() {
    if (!loaded) return;
    const q = key($("query").value),
      shape = $("shape").value;
    const visible = models.filter(
      (m) =>
        (!shape || shape === m.shape) &&
        [m.name, m.formula, aliases[m.formula] || ""].some((s) =>
          key(s).includes(q),
        ),
    );
    $("models").replaceChildren(...visible.map(card));
    $("summary").textContent = visible.length
      ? visible.length + " / " + models.length + " phân tử"
      : models.length
        ? "Không tìm thấy phân tử. Thử tên khác hoặc xóa bộ lọc."
        : "Chưa có mô hình công khai.";
    $("retry").hidden = models.length > 0;
    if (visible.length)
      select(visible.includes(current) ? current : visible[0]);
    else {
      clearView();
      $("detail").hidden = true;
    }
  }
  function prepare(m) {
    if (
      !m?.name ||
      m.id == null ||
      m.isPublic === false ||
      m.public === false ||
      (m.visibility && m.visibility !== "public") ||
      (m.status && !["published", "public", "active"].includes(m.status))
    )
      return null;
    if (!Array.isArray(m.atoms) || !m.atoms.length || !Array.isArray(m.bonds))
      return null;
    const ids = new Set(m.atoms.map((a) => String(a.id)));
    if (
      ids.size !== m.atoms.length ||
      m.atoms.some((a) => a.id == null || !/^[A-Z][a-z]?$/.test(a.symbol))
    )
      return null;
    if (
      m.bonds.some(
        (b) =>
          !ids.has(String(b.from)) ||
          !ids.has(String(b.to)) ||
          String(b.from) === String(b.to) ||
          ![1, 2, 3].includes(Number(b.order ?? 1)),
      )
    )
      return null;
    return {
      ...m,
      formula: chem.displayFormula(m),
      shape: m.shape || chem.inferShape(m)?.label || "Chưa xác định",
    };
  }
  async function load() {
    loaded = false;
    $("summary").textContent = "Đang tải thư viện…";
    $("retry").hidden = true;
    try {
      const [data, table] = await Promise.all([
        api.get("molecules"),
        api.get("elements"),
      ]);
      if (!Array.isArray(data) || !Array.isArray(table)) throw Error();
      elements = table
        .filter((e) => e?.symbol)
        .map((e) => ({
          ...e,
          atomicNumber: Number(e.atomicNumber),
          atomicMass: Number(e.atomicMass),
        }));
      models = data.map(prepare).filter(Boolean);
      const shapes = [...new Set(models.map((m) => m.shape))].sort((a, b) =>
        a.localeCompare(b, "vi"),
      );
      $("shape").replaceChildren(
        new Option("Tất cả hình dạng", ""),
        ...shapes.map((s) => new Option(s, s)),
      );
      loaded = true;
      filter();
    } catch {
      loaded = false;
      $("summary").textContent =
        "Không tải được thư viện. Hãy kiểm tra kết nối và thử lại.";
      $("retry").hidden = false;
    }
  }
  $("retry").onclick = load;
  $("flat").onclick = () => {
    flat = true;
    draw();
  };
  $("space").onclick = () => {
    flat = false;
    draw();
  };
  $("back").onclick = () =>
    $("models").querySelector('[aria-pressed="true"]')?.focus();
  $("query").oninput = () => {
    const query = $("query");
    query.setCustomValidity(
      query.value && !key(query.value)
        ? "Hãy nhập tên hoặc công thức, hoặc để trống ô tìm kiếm."
        : "",
    );
    filter();
  };
  $("shape").onchange = filter;
  $("filters").onsubmit = (e) => {
    e.preventDefault();
    $("models").querySelector("button")?.focus();
  };
  $("filters").onreset = () =>
    requestAnimationFrame(() => {
      $("query").setCustomValidity("");
      filter();
      $("query").focus();
    });
  load();
})();
