import dotenv from "dotenv";

dotenv.config();

const port = Number(process.env.PORT || 5000);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("Invalid server port configuration.");
}

const env = Object.freeze({
  PORT: port,

  HOST: process.env.HOST || "127.0.0.1",

  NODE_ENV: process.env.NODE_ENV || "development",

  CLIENT_URL:
    process.env.CLIENT_URL || "http://localhost:5173",

  MONGODB_URI: process.env.MONGODB_URI || "",

  MONGODB_DB_NAME:
    process.env.MONGODB_DB_NAME || "FallSense_DB",
});

export default env;