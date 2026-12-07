import { Router } from "express";
import { registro } from "../controllers/señales_controller.js";

const router = Router();

router.post("/register", registro);

export default router;
