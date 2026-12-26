"use strict";
const byId = (id) => document.getElementById(id);
const menu = byId("menu");
// Keep the inline model as the fallback when JavaScript is unavailable.
const libraryLink = byId("nav").querySelector('a[href="#phan-tu"]');
if (libraryLink) libraryLink.href = "pages/molecule-library.html";
function showNav(open) {
  menu.setAttribute("aria-expanded", String(open));
  byId("nav").classList.toggle("open", open);
}
menu.onclick = () => showNav(menu.getAttribute("aria-expanded") !== "true");
byId("nav").onclick = () => showNav(false);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    showNav(false);
    menu.focus();
  }
});

// Tọa độ mô hình chỉ dùng để minh họa góc liên kết.
const models = [
  {
    label: "Nước · H₂O",
    note: "Góc liên kết 104,5°",
    points: [
      [240, 100, "O", 66],
      [110, 201, "H", 42],
      [370, 201, "H", 42],
    ],
    edges: [
      [0, 1],
      [0, 2],
    ],
  },
  {
    label: "Carbon dioxide · CO₂",
    note: "Dạng thẳng, góc 180°",
    points: [
      [240, 148, "C", 48],
      [99, 148, "O", 55],
      [381, 148, "O", 55],
    ],
    edges: [
      [0, 1],
      [0, 2],
    ],
    double: true,
  },
  {
    label: "Oxi · O₂",
    note: "Một liên kết đôi",
    points: [
      [163, 147, "O", 64],
      [317, 147, "O", 64],
    ],
    edges: [[0, 1]],
    double: true,
  },
];
const switches = document.querySelectorAll(".switch button");
function draw(index) {
  const { label, note, points, edges, double } = models[index];
  const colors = { H: "hydrogen", O: "oxygen", C: "carbon" };
  const bonds = edges
    .map(([a, b]) => {
      const [x, y] = points[a],
        dx = points[b][0] - x,
        dy = points[b][1] - y;
      const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
      return (
        '<g transform="translate(' +
        x +
        " " +
        y +
        ") rotate(" +
        angle +
        ')">' +
        (double ? [-20, 5] : [-12])
          .map(
            (offset) =>
              '<rect y="' +
              offset +
              '" width="' +
              Math.hypot(dx, dy) +
              '" height="' +
              (double ? 15 : 24) +
              '" fill="url(#bond)"/>',
          )
          .join("") +
        "</g>"
      );
    })
    .join("");
  const spheres = points
    .map(
      ([x, y, s, r]) =>
        '<circle cx="' +
        x +
        '" cy="' +
        y +
        '" r="' +
        r +
        '" fill="url(#' +
        colors[s] +
        ')"/><text x="' +
        x +
        '" y="' +
        (y + 10) +
        '" font-size="32" font-weight="700" text-anchor="middle" fill="' +
        (s === "H" ? "#25436c" : "white") +
        '">' +
        s +
        "</text>",
    )
    .join("");
  // Chỉ dùng dữ liệu hình học nội bộ để dựng SVG.
  byId("atoms").innerHTML =
    bonds +
    spheres +
    (index === 0
      ? '<path d="M176 150 Q240 232 304 150" stroke="#3568ad" fill="none" stroke-width="2" stroke-dasharray="5 4"/><text x="240" y="219" text-anchor="middle" fill="#264a80" font-size="21">104,5°</text>'
      : "");
  byId("caption").textContent = label + "  ·  " + note;
  byId("model-title").textContent = label;
  switches.forEach((button, i) =>
    button.setAttribute("aria-pressed", String(i === index)),
  );
}
switches.forEach((button, i) => (button.onclick = () => draw(i)));
draw(0);

const registration = byId("signup"),
  lesson = byId("lesson");
function openSignup(name = "") {
  lesson.close();
  byId("receipt").textContent = "";
  if (!name) {
    try {
      name = localStorage.getItem("chemstudio.interest") || "";
    } catch {
      /* Lưu trữ bị tắt. */
    }
  }
  const choice = byId("course");
  choice.value = name;
  if (choice.selectedIndex < 0) choice.selectedIndex = 0;
  byId("receipt").textContent =
    choice.length < 2
      ? "Danh sách chưa sẵn sàng. Hãy đóng cửa sổ và tải lại khóa học."
      : "";
  registration.showModal();
}
document
  .querySelectorAll("[data-open]")
  .forEach(
    (b) =>
      (b.onclick = () =>
        b.dataset.open === "lesson" ? lesson.showModal() : openSignup()),
  );
document
  .querySelectorAll(".close")
  .forEach((b) => (b.onclick = () => b.closest("dialog").close()));
const answers = lesson.querySelectorAll("fieldset button");
answers.forEach(
  (button) =>
    (button.onclick = () => {
      answers.forEach((b) =>
        b.setAttribute("aria-pressed", String(button === b)),
      );
      byId("answer").textContent =
        button.textContent === "104,5°"
          ? "Đúng rồi! Hai liên kết O–H tạo góc khoảng 104,5°."
          : "Chưa đúng. Góc này lớn hơn 90° và nhỏ hơn 109,5°. Hãy thử lại.";
    }),
);
const email = byId("email");
byId("register").oninput = () => {
  email.setCustomValidity("");
  byId("receipt").textContent = "";
};
byId("register").onsubmit = (e) => {
  e.preventDefault();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)) {
    email.setCustomValidity(
      "Nhập địa chỉ email đầy đủ, ví dụ ban@example.com.",
    );
    email.reportValidity();
    return;
  }
  try {
    // Bản mẫu chỉ lưu tên khóa học, không lưu thông tin liên hệ.
    localStorage.setItem("chemstudio.interest", byId("course").value);
    byId("receipt").textContent =
      "Đã lưu lựa chọn " +
      byId("course").value +
      " trên thiết bị này. Email không được lưu.";
    email.value = "";
  } catch {
    byId("receipt").textContent =
      "Không thể lưu. Hãy kiểm tra quyền lưu trữ của trình duyệt.";
  }
};

const list = byId("courses"),
  statusBox = byId("status"),
  query = byId("query");
const element = (tag, text) => {
  const el = document.createElement(tag);
  el.textContent = text;
  return el;
};
let courses = [];
const art = [
  [
    "#deebff",
    "#2058bc",
    [0, 60, 120]
      .map(
        (a) =>
          '<ellipse rx="82" ry="29" transform="rotate(' +
          a +
          ')" /><circle transform="rotate(' +
          a +
          ')" cx="82" r="6" fill="currentColor"/>',
      )
      .join("") + '<circle r="13" fill="currentColor"/>',
  ],
  [
    "#ddf5f1",
    "#097066",
    '<path d="M-85 0l21-36h42L0 0l-22 36h-42z M-22-36h0 M0 0l21-36h42L85 0 63 36H21z M-74 0l16-27 M-56 27h29 M26-27h31 M74 0 57 27 M-22-36l17-25"/><circle cx="-5" cy="-61" r="5" fill="currentColor"/>',
  ],
  [
    "#eee6ff",
    "#7041b3",
    '<path d="M-20-49h40M-13-49v34l-33 55q-5 10 8 10h76q13 0 8-10l-33-55v-34"/><path fill="currentColor" opacity=".65" d="M-20 10q20-10 40 0L39 43H-39z"/><circle cx="43" cy="-28" r="9"/><circle cx="62" cy="-49" r="4"/><circle cx="-45" cy="-17" r="6"/>',
  ],
];
function makeCard(course) {
  const card = element("article", "");
  card.className = "card";
  const [tint, tone, icon] = art[courses.indexOf(course) % art.length];
  const cover = element("div", "");
  cover.className = "cover";
  cover.style.setProperty("--tone", tone);
  cover.style.setProperty("--tint", tint);
  cover.innerHTML =
    '<svg viewBox="-160 -80 320 160" aria-hidden="true"><g transform="translate(28 0) scale(.84)" stroke="currentColor" stroke-width="3" stroke-linejoin="round" fill="none">' +
    icon +
    "</g></svg>";
  cover.append(element("b", course.level));
  const details = element("details", ""),
    topics = element("ol", "");
  course.topics.forEach((t) => topics.append(element("li", t)));
  const signup = element("button", "Đăng ký học");
  signup.className = "btn";
  signup.onclick = () => openSignup(course.name);
  details.append(element("summary", "Xem đề cương"), topics, signup);
  card.append(
    cover,
    element("h3", course.name),
    element("p", course.summary),
    details,
  );
  return card;
}
function message(cls, text, label, action) {
  statusBox.hidden = false;
  statusBox.className = cls;
  statusBox.textContent = text + " ";
  const button = element("button", label);
  button.onclick = action;
  statusBox.append(button);
}
function normalize(s) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replaceAll("đ", "d")
    .trim();
}
function render() {
  const items = courses.filter((c) =>
    normalize([c.name, ...c.topics].join(" ")).includes(normalize(query.value)),
  );
  list.replaceChildren(...items.map(makeCard));
  statusBox.hidden = true;
  if (!items.length)
    message("empty-state", "Không tìm thấy khóa học.", "Xóa tìm kiếm", () => {
      query.value = "";
      render();
      query.focus();
    });
}
async function load() {
  query.disabled = true;
  statusBox.hidden = false;
  statusBox.className = "loading";
  statusBox.textContent = "Đang tải khóa học…";
  const controller = new AbortController(),
    timer = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch("assets/data/home.json", {
      signal: controller.signal,
    });
    if (!response.ok) throw Error();
    courses = await response.json();
    if (
      !Array.isArray(courses) ||
      !courses.every((c) => c?.name && c.summary && Array.isArray(c.topics))
    )
      throw Error();
    if (!courses.length) {
      message("empty-state", "Chưa có khóa học công khai.", "Tải lại", load);
      return;
    }
    const select = byId("course");
    select.length = 1;
    courses.forEach((c) => select.add(new Option(c.name, c.name)));
    query.disabled = false;
    render();
  } catch {
    message(
      "error-message",
      "Không tải được khóa học. Hãy kiểm tra kết nối.",
      "Thử lại",
      load,
    );
  } finally {
    clearTimeout(timer);
  }
}
byId("search").onsubmit = (e) => {
  e.preventDefault();
  if (!query.disabled) render();
};
query.oninput = render;
load();
