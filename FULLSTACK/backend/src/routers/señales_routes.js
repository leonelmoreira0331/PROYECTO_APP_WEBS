import { Router } from "express";
import { registro,
     confirmarMail, 
     recuperarPassword,
      verificarTokenPassword,
       restablecerPassword } from "../controllers/señales_controller.js";

const router = Router();

router.post("/register", registro);
router.get("/confirm/:token",confirmarMail);
router.post("/forgot-password", recuperarPassword);
router.get("/reset-password/:token", verificarTokenPassword);
router.post("/reset-password/:token", restablecerPassword);


export default router;
