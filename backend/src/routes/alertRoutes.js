import { Router } from "express";

import {
  receiveSOS,
  listAlerts,
  changeAlertStatus,
} from "../controllers/alertController.js";

const router = Router();

router.post("/sos", receiveSOS);

router.get("/", listAlerts);

router.patch(
  "/:kind/:id/status",
  changeAlertStatus
);

export default router;