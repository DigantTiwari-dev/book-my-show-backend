
import express from "express";
import { createScreen } from "../controllers/screen.controller.js";
import { getScreens } from "../controllers/screen.controller.js";
const router = express.Router();

router.post("/", createScreen);
router.get("/", getScreens)
export default router;
