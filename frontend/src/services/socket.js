import { io } from "socket.io-client";

const socket = io(
  import.meta.env.VITE_SOCKET_URL || "http://127.0.0.1:5000",
  {
    autoConnect: false,
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
  }
);

export const SOCKET_EVENTS = Object.freeze({
  MOTION_UPDATE: "motion:update",
  FALL_DETECTED: "fall:detected",
  ALERT_CREATED: "alert:created",
  ALERT_UPDATED: "alert:updated",
  DEVICE_HEARTBEAT: "device:heartbeat",
  DEVICE_UPDATED: "device:updated",
  SETTINGS_UPDATED: "settings:updated",
});

export const connectSocket = () => socket.connect();
export const disconnectSocket = () => socket.disconnect();

export function subscribeToEvent(event, callback) {
  socket.on(event, callback);

  return () => socket.off(event, callback);
}

export function subscribeToConnection(callback) {
  socket.on("connect", callback);
  socket.on("disconnect", callback);

  return () => {
    socket.off("connect", callback);
    socket.off("disconnect", callback);
  };
}

export const getConnectionSnapshot = () => socket.connected;

export default socket;
