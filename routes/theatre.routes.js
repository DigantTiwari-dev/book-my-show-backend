import express from "express";

import { createTheatre } from "../controllers/theatre.controller.js";

const router = express.Router()

router.post("/", createTheatre)

export default router;