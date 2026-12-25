import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:5000/api",
  timeout: 10000,
});

export const DATA_SOURCE =
  import.meta.env.VITE_DATA_SOURCE === "simulation" ? "simulation" : "device";

export const DEVICE_ID = import.meta.env.VITE_DEVICE_ID || "FallSense-001";

api.interceptors.response.use(
  (response) => {
    if (response.data?.success === false) {
      throw new Error(response.data.message || "API request failed.");
    }

    return response.data?.data;
  },
  (error) => Promise.reject(
    new Error(error.response?.data?.message || error.message)
  )
);

const encode = encodeURIComponent;

export const deviceApi = {
  getAll: () => api.get("/devices"),
  getById: (id) => api.get(`/devices/${encode(id)}`),
  update: (id, data) => api.patch(`/devices/${encode(id)}`, data),
};

export const motionApi = {
  getLatest: (id) => api.get(`/motion/${encode(id)}/latest`),
  getHistory: (id, limit = 30) =>
    api.get(`/motion/${encode(id)}/history`, {
      params: { limit },
    }),
};

export const fallApi = {
  getAll: (params = {}) =>
    api.get("/falls", {
      params: { ...params, source: DATA_SOURCE },
    }),
  createSimulation: (data) =>
    api.post("/falls", { ...data, source: "simulation" }),
};

export const alertApi = {
  getAll: (params = {}) =>
    api.get("/alerts", {
      params: { ...params, source: DATA_SOURCE },
    }),
  updateStatus: (kind, id, status) =>
    api.patch(`/alerts/${encode(kind)}/${encode(id)}/status`, { status }),
  createSimulation: (data) =>
    api.post("/alerts/sos", { ...data, source: "simulation" }),
};

export const analyticsApi = {
  getOverview: (params = {}) =>
    api.get("/analytics/overview", {
      params: { ...params, source: DATA_SOURCE },
    }),
  getFalls: (days = 7, params = {}) =>
    api.get("/analytics/falls", {
      params: { ...params, days, source: DATA_SOURCE },
    }),
};

export const settingsApi = {
  get: (id) => api.get(`/settings/${encode(id)}`),
  update: (id, data) => api.put(`/settings/${encode(id)}`, data),
  reset: (id) => api.post(`/settings/${encode(id)}/reset`),
};

export default api;
