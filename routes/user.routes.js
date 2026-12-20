import express from "express"

import {loginUser, registerUser} from "../controllers/user.controller.js"
import { createMovie } from "../controllers/movie.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";
import adminMiddleware from "../middleware/admin.middleware.js";

const router = express.Router();

router.post("/register", registerUser)
router.post("/login", loginUser)
router.post("/",authMiddleware,adminMiddleware,createMovie);

export default router 


