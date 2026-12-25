const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

export function getToken() {
  return localStorage.getItem("ll_auth_token") || "";
}

export function setToken(token) {
  if (token) localStorage.setItem("ll_auth_token", token);
  else localStorage.removeItem("ll_auth_token");
}

export async function apiRequest(path, options = {}) {
  const token = getToken();
  const headers = {
    ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers
  };

  const response = await fetch(`${API_BASE_URL}/api${path}`, {
    ...options,
    headers
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401) setToken("");
    throw new Error(data.message || `Request failed (${response.status})`);
  }

  return data;
}

export const api = {
  health: () => apiRequest("/health"),
  login: (credentials) =>
    apiRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials)
    }),
  adminLogin: (credentials) =>
    apiRequest("/auth/admin/login", {
      method: "POST",
      body: JSON.stringify(credentials)
    }),
  register: (details) =>
    apiRequest("/auth/register", {
      method: "POST",
      body: JSON.stringify(details)
    }),
  me: () => apiRequest("/auth/me"),
  products: (params = "") => apiRequest(`/products${params}`),
  product: (id) => apiRequest(`/products/${id}`),
  dashboard: () => apiRequest("/admin/dashboard"),
  analytics: (range = "30d") => apiRequest(`/admin/analytics?range=${encodeURIComponent(range)}`),
  reports: (params = {}) => {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") query.set(key, String(value));
    });
    return apiRequest(`/admin/reports?${query.toString()}`);
  }
};


