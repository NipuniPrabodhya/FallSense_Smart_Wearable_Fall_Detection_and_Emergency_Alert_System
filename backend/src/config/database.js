import dns from "node:dns";
import mongoose from "mongoose";

import env from "./env.js";

if (process.env.DNS_SERVERS) {
  dns.setServers(
    process.env.DNS_SERVERS.split(",").map(
      (server) => server.trim()
    )
  );
}

export async function connectDatabase() {
  if (!env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not configured.");
  }

  await mongoose.connect(env.MONGODB_URI, {
    dbName: env.MONGODB_DB_NAME,
    serverSelectionTimeoutMS: 10000,
  });

  console.log("[DATABASE] MongoDB connected.");
  console.log(
    `[DATABASE] Database Name: ${mongoose.connection.name}`
  );
}

export async function disconnectDatabase() {
  await mongoose.disconnect();

  console.log("[DATABASE] MongoDB disconnected.");
}

export function getDatabaseStatus() {
  const states = {
    0: "Disconnected",
    1: "Connected",
    2: "Connecting",
    3: "Disconnecting",
  };

  return (
    states[mongoose.connection.readyState] ||
    "Unknown"
  );
}