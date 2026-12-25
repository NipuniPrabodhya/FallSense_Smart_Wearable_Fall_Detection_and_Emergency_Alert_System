import { Server } from "socket.io";

let io = null;

export const initializeSocket = (httpServer) => {

    if (io) {
        return io;
    }

    io = new Server(httpServer, {
        cors: {
            origin: process.env.CLIENT_URL
                || "http://localhost:5173",

            methods: ["GET", "POST"],
        },

        pingInterval: 25000,
        pingTimeout: 20000,
    });

    io.on("connection", (socket) => {

        console.log(
            `[SOCKET] Client connected: ${socket.id}`
        );

        socket.emit("server:connected", {
            message: "Connected to FallSense real-time server.",
            socketId: socket.id,
            timestamp: new Date().toISOString(),
        });

        socket.on("disconnect", (reason) => {

            console.log(
                `[SOCKET] Client disconnected: ${socket.id}`
            );

            console.log(`[SOCKET] Reason: ${reason}`);
        });
    });

    console.log("[SOCKET] Socket.IO initialized.");

    return io;
};


export const getIO = () => {

    if (!io) {
        throw new Error("Socket.IO has not been initialized.");
    }

    return io;
};


export const emitRealtimeEvent = (event, data) => {

    if (!io) {
        console.warn("[SOCKET] Server not initialized.");
        return false;
    }

    io.emit(event, data);

    return true;
};