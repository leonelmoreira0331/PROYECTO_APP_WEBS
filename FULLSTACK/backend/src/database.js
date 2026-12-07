import mongoose from "mongoose";

async function connection() {
    try {
        const uri = process.env.MONGODB_URI_LOCAL || "mongodb://localhost:27017/Pacientes";
        const { connection } = await mongoose.connect(uri);
        console.log(`Base de datos conectada en ${connection.host} - ${connection.port}`);
    } catch (error) {
        console.log("Error al conectar la base de datos:", error);
    }
}

export default connection;
