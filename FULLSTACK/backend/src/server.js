// Requerir modulos
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import routerSeñales from "./routers/señales_routes.js";

// Inicializaciones
const app = express();

// Configuraciones
dotenv.config();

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

// Exportar instancia de express por medio de app
export default app;
