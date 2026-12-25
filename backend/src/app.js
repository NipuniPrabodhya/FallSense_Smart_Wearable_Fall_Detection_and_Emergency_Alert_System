import express from "express";
import cors from "cors";
import helmet from "helmet";

import env from "./config/env.js";
import apiRoutes from "./routes/index.js";

import {
  notFound,
  errorHandler,
} from "./middleware/errorMiddleware.js";

import {
  successResponse,
} from "./utils/apiResponse.js";

const app = express();

// Middleware
app.use(helmet());

app.use(
  cors({
    origin: env.CLIENT_URL,
  })
);

app.use(express.json({ limit: "100kb" }));

// Root endpoint
app.get("/", (req, res) => {
  return successResponse(
    res,
    "Welcome to FallSense Backend API",
    {
      version: "0.2.0",
      healthEndpoint: "/api/health",
    }
  );
});

// API routes
app.use("/api", apiRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

export default app;