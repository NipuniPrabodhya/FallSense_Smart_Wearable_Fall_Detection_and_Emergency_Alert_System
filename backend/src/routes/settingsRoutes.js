import { Router } from "express";

import {
  getSettings,
  saveSettings,
  resetSettings,
} from "../controllers/settingsController.js";

const router = Router();

router.get("/:id", getSettings);

router.put("/:id", saveSettings);

router.post("/:id/reset", resetSettings);

export default router;