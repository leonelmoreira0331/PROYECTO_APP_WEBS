import { Router } from "express";
import {
    registro,
    confirmarMail,
    recuperarPassword,
    verificarTokenPassword,
    restablecerPassword,
    login,
    perfil,
    actualizarPerfil,
    cambiarPassword
} from "../controllers/señales_controller.js";
import { verificarTokenJWT } from "../middlewares/JWT.js";

const router = Router();

// Rutas públicas
router.post("/register", registro);
router.get("/confirm/:token", confirmarMail);
router.post("/forgot-password", recuperarPassword);
router.get("/reset-password/:token", verificarTokenPassword);
router.post("/reset-password/:token", restablecerPassword);
router.post("/login", login);

// Rutas privadas
router.get("/perfil", verificarTokenJWT, perfil);
router.put("/perfil", verificarTokenJWT, actualizarPerfil);
router.put("/perfil/password", verificarTokenJWT, cambiarPassword);
export default router;