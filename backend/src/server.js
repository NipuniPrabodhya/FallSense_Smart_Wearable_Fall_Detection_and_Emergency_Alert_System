import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";

dotenv.config();

const app = express();

const PORT = Number(process.env.PORT || 5000);
const HOST = process.env.HOST || "127.0.0.1";

// Middleware
app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  })
);

app.use(express.json());

// Root endpoint
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to FallSense Backend API",
    version: "0.1.0",
  });
});

// System health endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    service: "FallSense API",
    status: "running",
    version: "0.1.0",
    environment: process.env.NODE_ENV || "development",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// Start server
app.listen(PORT, HOST, () => {
  console.log("================================");
  console.log("FallSense Backend API");
  console.log("================================");
  console.log(`Server: http://${HOST}:${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV}`);
  console.log("Status: Running");
  console.log("================================");
});