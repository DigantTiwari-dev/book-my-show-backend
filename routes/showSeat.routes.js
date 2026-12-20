import express from "express";
import {
  generateSeats,
  getSeatsByShow
} from "../controllers/showSeat.controller.js";


const router = express.Router();

router.post("/:showId/generate", generateSeats);

export default router;