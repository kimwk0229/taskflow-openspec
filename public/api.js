// 공용 fetch 래퍼 - 쿠키 기반 세션을 자동 포함하고 JSON을 처리한다
window.api = {
  async request(method, path, body) {
    const res = await fetch(path, {
      method,
      credentials: "include",
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });

    let data = null;
    const text = await res.text();
    if (text) {
      try {
        data = JSON.parse(text);
      } catch {
        data = null;
      }
    }

    if (!res.ok) {
      const error = new Error((data && data.error) || `Request failed with ${res.status}`);
      error.status = res.status;
      error.data = data;
      throw error;
    }

    return data;
  },

  get(path) {
    return this.request("GET", path);
  },
  post(path, body) {
    return this.request("POST", path, body);
  },
  patch(path, body) {
    return this.request("PATCH", path, body);
  },
  delete(path) {
    return this.request("DELETE", path);
  },
};
