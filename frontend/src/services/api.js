import axios from "axios";

const api = axios.create({
    baseURL:
        import.meta.env.VITE_API_BASE_URL ||
        "http://127.0.0.1:5000/api",

    timeout: 10000,
});

export const DATA_SOURCE =
    import.meta.env.VITE_DATA_SOURCE || "device";

api.interceptors.response.use(
    (response) => response.data.data,

    (error) => Promise.reject(
        new Error(
            error.response?.data?.message ||
            error.message
        )
    )
);

export const deviceApi = {
    getAll: () => api.get("/devices"),

    getById: (id) => api.get(`/devices/${id}`),

    update: (id, data) =>
        api.patch(`/devices/${id}`, data),
};

export const motionApi = {
    getLatest: (id) =>
        api.get(`/motion/${id}/latest`),

    getHistory: (id, limit = 30) =>
        api.get(`/motion/${id}/history`, {
            params: { limit }
        }),
};

export const fallApi = {
    getAll: (params = {}) =>
        api.get("/falls", {
            params: { source: DATA_SOURCE, ...params }
        }),
};

export const alertApi = {
    getAll: (params = {}) =>
        api.get("/alerts", {
            params: { source: DATA_SOURCE, ...params }
        }),

    updateStatus: (kind, id, status) =>
        api.patch(`/alerts/${kind}/${id}/status`, {
            status
        }),

    createSOS: (data) =>
        api.post("/alerts/sos", {
            ...data,
            source: DATA_SOURCE
        }),
};

export const analyticsApi = {
    getOverview: (params = {}) =>
        api.get("/analytics/overview", {
            params: { source: DATA_SOURCE, ...params }
        }),

    getFalls: (days = 7, params = {}) =>
        api.get("/analytics/falls", {
            params: {
                days,
                source: DATA_SOURCE,
                ...params
            }
        }),
};

export const settingsApi = {
    get: (id) =>
        api.get(`/settings/${id}`),

    update: (id, data) =>
        api.put(`/settings/${id}`, data),

    reset: (id) =>
        api.post(`/settings/${id}/reset`),
};

export default api;