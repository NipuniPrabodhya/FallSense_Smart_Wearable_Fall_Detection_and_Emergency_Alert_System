import { Router } from "express";

import {
  receiveMotionData,
  getLatestReading,
  getHistory,
} from "../controllers/motionController.js";

const router = Router();

router.post("/", receiveMotionData);

router.get("/:id/latest", getLatestReading);

router.get("/:id/history", getHistory);

export default router;