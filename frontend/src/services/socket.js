import { io } from "socket.io-client";

const SOCKET_URL =
    import.meta.env.VITE_SOCKET_URL ||
    "http://127.0.0.1:5000";

export const SOCKET_EVENTS = Object.freeze({
    SERVER_CONNECTED: "server:connected",
    MOTION_UPDATE: "motion:update",
    FALL_DETECTED: "fall:detected",
    ALERT_CREATED: "alert:created",
    ALERT_UPDATED: "alert:updated",
    DEVICE_HEARTBEAT: "device:heartbeat",
    DEVICE_UPDATED: "device:updated",
    SETTINGS_UPDATED: "settings:updated",
});

const socket = io(SOCKET_URL, {
    autoConnect: false,
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
});

export const connectSocket = () => socket.connect();

export const disconnectSocket = () => socket.disconnect();

export const subscribeToEvent = (event, callback) => {
    socket.on(event, callback);

    return () => socket.off(event, callback);
};

export default socket;