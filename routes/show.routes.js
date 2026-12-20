import express from "express";


import { createShow, getShow } from "../controllers/show.controller.js";

const router = express.Router()

router.post("/", createShow)
router.get("/", getShow)

export default router