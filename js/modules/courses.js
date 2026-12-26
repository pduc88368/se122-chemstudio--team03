(() => {
  const el = (id) => document.getElementById(id);
  const node = (tag, text, cls = "") => {
    const item = document.createElement(tag);
    item.className = cls;
    item.textContent = text;
    return item;
  };
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
  const demo =
    local &&
    !window.ChemSession &&
    (!window.CHEM_API_URL ||
      ["localhost", "127.0.0.1", "[::1]"].includes(
        new URL(window.CHEM_API_URL, location.href).hostname,
      )) &&
    new URLSearchParams(location.search).get("demo") === "student";
  // TASK-26 can supply the authenticated user and logout handler before this script.
  const session = window.ChemSession;
  const user =
    session?.user ??
    (demo ? { role: "student", id: 3, status: "active" } : null);
  const student =
    user?.role === "student" && user.status === "active" && user.id != null;
  const dialog = el("detail");
  let courses = [],
    chapters = [],
    selected,
    saving = false,
    ready = false;
  const joined = new Set();
  const enc = encodeURIComponent;
  const same = (a, b) => String(a) === String(b);
  const normalize = (s) =>
    String(s)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replaceAll("đ", "d")
      .trim();
  // Only the five original sample records lack a semester.
  const samples = { 1: 1, 2: 1, 3: 2, 4: 2, 5: 1 };
  function term(c) {
    if (c.semester != null && String(c.semester).trim()) {
      return /^\d+$/.test(c.semester)
        ? "Học kỳ " + c.semester
        : String(c.semester);
    }
    return Object.hasOwn(samples, c.id)
      ? "Học kỳ " + samples[c.id]
      : "Chưa phân học kỳ";
  }
  const syllabus = (c) =>
    chapters
      .filter((x) => same(x.courseId, c.id))
      .sort((a, b) => a.order - b.order);
  const active = (c) => joined.has(String(c.id));
  const records = () => "enrollments?studentId=" + enc(user.id);
  const lesson = (c) => "lesson-view.html?courseId=" + enc(c.id);
  el("demo").hidden = !demo || !!session?.user;
  ChemLayout.mount({
    role: user?.role || "guest",
    onLogout:
      session?.logout ||
      (demo ? () => location.assign("courses.html") : undefined),
  });

  function artwork(i) {
    const art = node("div", "", "art");
    art.setAttribute("aria-hidden", "true");
    const themes = [
      ["#214bb5", "He"],
      ["#006b65", "H₂O"],
      ["#6942a4", "CH₄"],
      ["#99401d", "pH"],
      ["#215475", "Na⁺"],
    ];
    const [color, symbol] = themes[i % themes.length];
    art.style.setProperty("--tone", color);
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 170 140");
    function draw(tag, attrs) {
      const shape = document.createElementNS(ns, tag);
      for (const [key, value] of Object.entries(attrs))
        shape.setAttribute(key, value);
      svg.append(shape);
    }
    for (let angle = 0; angle < 180; angle += 60) {
      draw("ellipse", {
        cx: 85,
        cy: 70,
        rx: 76,
        ry: 26,
        stroke: "white",
        "stroke-opacity": 0.52,
        fill: "none",
        transform: "rotate(" + (angle + i * 17) + " 85 70)",
      });
    }
    draw("circle", { cx: 85, cy: 70, r: 11, fill: "white" });
    for (const a of [0, 120, 240]) {
      const rad = ((a + i * 17) * Math.PI) / 180;
      draw("circle", {
        cx: 85 + 76 * Math.cos(rad),
        cy: 70 + 76 * Math.sin(rad),
        r: 5,
        fill: "#baf5ff",
      });
    }
    art.append(svg, node("b", symbol), node("span", "CHEMSTUDIO"));
    return art;
  }

  function card(c, i) {
    const article = node("article", "");
    article.dataset.course = String(c.id);
    const body = node("div", "", "body");
    const list = syllabus(c);
    const actions = node("div", "", "actions");
    const action = (label, fn, cls) => {
      const button = node("button", label, cls);
      button.setAttribute("aria-label", label + " · " + c.title);
      button.onclick = fn;
      actions.append(button);
    };
    action("Xem đề cương", () => openCourse(c));
    if (active(c))
      action("Vào học", () => location.assign(lesson(c)), "primary");
    else if (!user || student)
      action("Đăng ký", () => openCourse(c, true), "primary");
    body.append(
      node("small", [c.classId, term(c)].filter(Boolean).join(" · ")),
      node("h2", c.title),
      node(
        "p",
        list.length
          ? list.length + " chương · " + list[0].title
          : "Đang cập nhật đề cương",
      ),
      actions,
    );
    article.append(artwork(i), body);
    return article;
  }

  function render() {
    if (!ready) return;
    const q = normalize(el("query").value),
      t = el("term").value;
    const grid = el("grid");
    grid.replaceChildren();
    courses.forEach((c, i) => {
      if (
        (!t || term(c) === t) &&
        normalize([c.title, c.classId].join(" ")).includes(q)
      )
        grid.append(card(c, i));
    });
    const n = grid.childElementCount;
    el("result").textContent = n
      ? n + " khóa học"
      : courses.length
        ? "Không tìm thấy khóa học. Hãy thử từ khóa khác hoặc xóa bộ lọc."
        : "Chưa có khóa học được công bố.";
    el("retry").hidden = !!courses.length;
  }
  async function load() {
    ready = false;
    el("result").textContent = "Đang tải khóa học…";
    el("retry").hidden = true;
    el("grid").replaceChildren();
    try {
      const [data, units, entries] = await Promise.all([
        api.get("courses?status=published"),
        api.get("chapters"),
        student ? api.get(records()) : [],
      ]);
      if (![data, units, entries].every(Array.isArray))
        throw Error("Dữ liệu không hợp lệ");
      courses = data.filter(
        (c) => c.status === "published" && c.id != null && c.title,
      );
      chapters = units;
      joined.clear();
      entries
        .filter((e) => same(e.studentId, user?.id))
        .forEach((e) => joined.add(String(e.courseId)));
      const options = [...new Set(courses.map(term))].sort((a, b) =>
        a.localeCompare(b, "vi", { numeric: true }),
      );
      el("term").replaceChildren(
        new Option("Tất cả học kỳ", ""),
        ...options.map((t) => new Option(t, t)),
      );
      ready = true;
      render();
    } catch {
      el("result").textContent =
        "Không tải được khóa học. Kiểm tra kết nối với máy chủ rồi thử lại.";
      el("retry").hidden = false;
    }
  }

  function link(text, href, cls) {
    const a = node("a", text, cls);
    a.href = href;
    el("links").append(a);
  }
  function details(c) {
    el("links").replaceChildren();
    el("enroll").hidden = !student || active(c);
    let hint = "";
    if (active(c)) {
      hint = "Bạn đã đăng ký khóa học này.";
      link("Vào học", lesson(c), "primary");
    } else if (!user) {
      hint =
        "Đăng nhập bằng tài khoản sinh viên đã được duyệt để đăng ký khóa học.";
      const next = "?next=" + enc("courses.html?courseId=" + enc(c.id));
      link("Đăng nhập", "login.html" + next, "primary");
      link("Tạo tài khoản", "register.html" + next);
    } else if (!student)
      hint = "Chỉ tài khoản sinh viên đang hoạt động mới được đăng ký.";
    el("hint").textContent = hint;
  }
  function openCourse(c, register = false) {
    selected = c;
    el("enroll").reset();
    el("feedback").textContent = "";
    el("title").textContent = c.title;
    el("meta").textContent = term(c);
    const list = syllabus(c);
    el("chapters").replaceChildren(
      ...(list.length
        ? list.map((x) => node("li", x.title))
        : [node("li", "Đang cập nhật")]),
    );
    details(c);
    dialog.showModal();
    dialog.scrollTop = 0;
    if (register)
      (student ? el("agree") : el("links").querySelector("a"))?.focus();
  }

  async function save(c) {
    const enrolled = await api.get(records() + "&courseId=" + enc(c.id));
    if (
      enrolled.some((e) => same(e.studentId, user.id) && same(e.courseId, c.id))
    )
      return;
    await api.post("enrollments", {
      studentId: user.id,
      courseId: c.id,
      enrolledAt: new Date().toISOString(),
    });
  }
  el("enroll").onsubmit = async (e) => {
    e.preventDefault();
    const c = selected;
    if (!student || !c || active(c) || saving || !e.target.reportValidity())
      return;
    saving = true;
    const submit = e.target.querySelector("button");
    submit.disabled = el("close").disabled = el("agree").disabled = true;
    el("feedback").textContent = "Đang lưu…";
    try {
      const key = "enroll-" + user.id + "-" + c.id;
      if (navigator.locks) await navigator.locks.request(key, () => save(c));
      else await save(c);
      joined.add(String(c.id));
      el("feedback").textContent = "";
      details(c);
      el("links").querySelector("a").focus();
      ChemLayout.toast("Đã đăng ký " + c.title + ".", "success");
    } catch {
      el("feedback").textContent =
        "Chưa xác nhận được đăng ký. Kiểm tra kết nối rồi thử lại.";
    } finally {
      saving = false;
      submit.disabled = el("close").disabled = el("agree").disabled = false;
    }
  };
  dialog.oncancel = (e) => {
    if (saving) e.preventDefault();
  };
  dialog.onclose = () => {
    if (active(selected)) {
      const index = courses.indexOf(selected);
      const old = el("grid").querySelectorAll("article");
      const pos = [...old].findIndex((a) =>
        same(a.dataset.course, selected.id),
      );
      if (pos >= 0) {
        const next = card(selected, index);
        old[pos].replaceWith(next);
        next.querySelector(".primary").focus();
      } else render();
    }
  };
  el("close").onclick = () => dialog.close();
  el("filters").onsubmit = (e) => e.preventDefault();
  el("filters").onreset = () =>
    requestAnimationFrame(() => {
      render();
      el("query").focus();
    });
  el("query").oninput = el("term").onchange = render;
  el("retry").onclick = load;
  load().then(() => {
    const id = new URLSearchParams(location.search).get("courseId");
    const c = courses.find((x) => same(x.id, id));
    if (ready && c) openCourse(c);
  });
})();
