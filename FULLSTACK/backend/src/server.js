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
const allowedOrigins = new Set([
    "http://localhost:5173",
    "https://senalesia.netlify.app",
    ...(process.env.FRONTEND_URL || "")
        .split(",")
        .map((origin) => origin.trim())
        .filter(Boolean)
]);

app.use(cors({
    origin: [...allowedOrigins],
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
