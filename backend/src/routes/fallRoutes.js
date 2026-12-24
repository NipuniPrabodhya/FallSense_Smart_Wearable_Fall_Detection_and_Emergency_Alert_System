import { Router } from "express";

import {
  receiveFallEvent,
  listFallEvents,
  getFallEvent,
} from "../controllers/fallController.js";

const router = Router();

router.post("/", receiveFallEvent);

router.get("/", listFallEvents);

router.get("/:id", getFallEvent);

export default router;