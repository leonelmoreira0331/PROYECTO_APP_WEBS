import { Router } from "express";
import fileUpload from "express-fileupload";
import { registrarUsuario } from "../controllers/usuario_controller.js";
import { verificarTokenJWT, soloAdmin } from "../middlewares/JWT.js";

const router = Router();

const subirFoto = fileUpload({
    defParamCharset: "utf8", 
    useTempFiles: true,
    tempFileDir: "./uploads",
    limits: { fileSize: 5 * 1024 * 1024 },
    abortOnLimit: true
});

router.post("/usuarios", verificarTokenJWT, soloAdmin, subirFoto, registrarUsuario);

export default router;