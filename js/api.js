/* Nạp trước các script của trang. Xem ví dụ trong README. */
(() => {
  const base = (window.CHEM_API_URL || "http://localhost:3000").replace(/\/+$/, "");
  let pending = 0;

  function updateLoading(delta) {
    pending += delta;
    if (pending === 0 || (pending === 1 && delta > 0)) {
      window.dispatchEvent(new CustomEvent("api:loading", {
        detail: { loading: pending > 0 }
      }));
    }
  }

  async function request(method, path, data, { signal } = {}) {
    updateLoading(1);
    try {
      const options = { method, signal };
      if (data !== undefined) {
        options.headers = { "Content-Type": "application/json" };
        options.body = JSON.stringify(data);
      }
      const response = await fetch(base + "/" + path.replace(/^\/+/, ""), options);
      const text = await response.text();
      if (!response.ok) {
        const error = new Error("Lỗi HTTP " + response.status + " khi gọi " + path);
        error.status = response.status;
        error.body = text;
        throw error;
      }
      return text ? JSON.parse(text) : null;
    } catch (error) {
      if (error.name !== "AbortError") {
        window.dispatchEvent(new CustomEvent("api:error", {
          detail: { method, path, error }
        }));
      }
      throw error;
    } finally {
      updateLoading(-1);
    }
  }

  window.api = {
    get: (path, options) => request("GET", path, undefined, options),
    post: (path, data, options) => request("POST", path, data, options),
    put: (path, data, options) => request("PUT", path, data, options),
    patch: (path, data, options) => request("PATCH", path, data, options),
    delete: (path, options) => request("DELETE", path, undefined, options)
  };
})();
