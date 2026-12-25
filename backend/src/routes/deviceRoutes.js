import { Router } from "express";

import {
  createDevice,
  listDevices,
  getDevice,
  modifyDevice,
  receiveHeartbeat,
} from "../controllers/deviceController.js";

const router = Router();

router.post("/", createDevice);

router.get("/", listDevices);

router.get("/:id", getDevice);

router.patch("/:id", modifyDevice);

router.post("/:id/heartbeat", receiveHeartbeat);

export default router;