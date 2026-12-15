import app from "./server.js";
import connection from "./database.js";

const startServer = async () => {
    await connection();
    app.listen(app.get("port"), () => {
        console.log("SERVER ON en el puerto", app.get("port"));
    });
};

startServer().catch((error) => {
    console.error("SERVER STARTUP FAILED:", error);
    process.exit(1);
});
