// Requerir modulos
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { v2 as cloudinary } from "cloudinary";
import routerUsuario from "./routers/usuario_routes.js";
import routerSeñales from "./routers/señales_routes.js";

// Inicializaciones
const app = express();

// Configuraciones
dotenv.config();
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

// Middlewares (cors SIEMPRE antes de las rutas)
app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json());

// Variables globales
app.set("port", process.env.PORT || 3000);

// Rutas
app.get("/", (req, res) => {
    res.status(200).json({ msg: "Bienvenido :)......" });
});

// Funciona con /senas/register 
app.use(["/senas"], routerSeñales);
app.use("/senas", routerUsuario);

// Exportar instancia de express por medio de app
export default app;