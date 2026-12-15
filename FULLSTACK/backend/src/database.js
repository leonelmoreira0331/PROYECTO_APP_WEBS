import mongoose from "mongoose";

async function connection() {
    const mongoUri = process.env.MONGODB_URI ||
        (process.env.NODE_ENV === "production" ? undefined : process.env.MONGODB_URI_LOCAL);

    if (!mongoUri) {
        throw new Error("Set MONGODB_URI to a reachable MongoDB database.");
    }

    if (
        process.env.NODE_ENV === "production" &&
        /^mongodb(?:\+srv)?:\/\/(?:localhost|127\.0\.0\.1|\[::1\])(?::\d+)?(?:\/|$)/i.test(mongoUri)
    ) {
        throw new Error("MONGODB_URI cannot point to localhost in production.");
    }

    const { connection: databaseConnection } = await mongoose.connect(mongoUri);
    console.log(`Database is connected on ${databaseConnection.host} - ${databaseConnection.port}`);
}

export default connection;
