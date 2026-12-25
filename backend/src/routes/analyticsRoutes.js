import express from "express";

import {
    getOverview,
    getFalls,
} from "../controllers/analyticsController.js";

const router = express.Router();

router.get("/overview", getOverview);
router.get("/falls", getFalls);

export default router;