import { Router } from "express";
import { registro, confirmarMail } from "../controllers/señales_controller.js";

const router = Router();

router.post("/register", registro);
router.get('/confirm/:token', confirmarMail)

export default router;
