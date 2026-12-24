import { Router } from "express";

import healthRoutes from "./healthRoutes.js";
import deviceRoutes from "./deviceRoutes.js";
import motionRoutes from "./motionRoutes.js";
import fallRoutes from "./fallRoutes.js";

const router = Router();

router.use("/health", healthRoutes);
router.use("/devices", deviceRoutes);
router.use("/motion", motionRoutes);
router.use("/falls", fallRoutes);

export default router;