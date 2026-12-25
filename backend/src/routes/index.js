import { Router } from "express";

import healthRoutes from "./healthRoutes.js";
import deviceRoutes from "./deviceRoutes.js";
import motionRoutes from "./motionRoutes.js";
import fallRoutes from "./fallRoutes.js";
import alertRoutes from "./alertRoutes.js";
import settingsRoutes from "./settingsRoutes.js";
import analyticsRoutes from "./analyticsRoutes.js";

const router = Router();

router.use("/health", healthRoutes);
router.use("/devices", deviceRoutes);
router.use("/motion", motionRoutes);
router.use("/falls", fallRoutes);
router.use("/alerts", alertRoutes);
router.use("/settings", settingsRoutes);
router.use("/analytics", analyticsRoutes);

export default router;