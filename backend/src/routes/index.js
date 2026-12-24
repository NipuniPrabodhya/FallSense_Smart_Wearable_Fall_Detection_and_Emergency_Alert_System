import { Router } from "express";

import healthRoutes from "./healthRoutes.js";
import deviceRoutes from "./deviceRoutes.js";

const router = Router();

router.use("/health", healthRoutes);
router.use("/devices", deviceRoutes);

export default router;