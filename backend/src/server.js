import app from "./app.js";
import env from "./config/env.js";
import { createServer } from "node:http";
import { initializeSocket } from "./sockets/socketServer.js";

import {
  connectDatabase,
  disconnectDatabase,
} from "./config/database.js";

let server;
let shuttingDown = false;

async function startServer() {
  try {
    console.log("[INFO] Starting FallSense Backend...");

    await connectDatabase();
    const server = createServer(app);

const io = initializeSocket(server);

    server.listen(env.PORT, env.HOST, () => {
      console.log("================================");
      console.log("FallSense Backend API");
      console.log("================================");

      console.log(
        `Server: http://${env.HOST}:${env.PORT}`
      );

      console.log(`Environment: ${env.NODE_ENV}`);
      console.log(`Database: ${env.MONGODB_DB_NAME}`);
      console.log("Status: Running");
      console.log("================================");
    });

    server.on("error", async (error) => {
      console.error("[SERVER ERROR]", error.message);

      await shutdown("Server error", 1);
    });
  } catch (error) {
    console.error("[STARTUP ERROR]", error.name);
    console.error("[DETAILS]", error.message);

    process.exit(1);
  }
}

async function shutdown(signal, exitCode = 0) {
  if (shuttingDown) return;

  shuttingDown = true;

  console.log(`[INFO] Shutdown requested: ${signal}`);

  try {
    if (server?.listening) {
      await new Promise((resolve, reject) => {
        server.close((error) => {
          if (error) reject(error);
          else resolve();
        });
      });
    }

    await disconnectDatabase();

    process.exit(exitCode);
  } catch {
    console.error("[ERROR] Shutdown failed.");
    process.exit(1);
  }
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

startServer();