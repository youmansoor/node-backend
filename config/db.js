
const mongoose = require("mongoose");

let connectionPromise = null;

const connectdb = async () => {
    try {
        const Mongo_URL = process.env.Mongo_URL;

        // Check Environment Variable
        if (!Mongo_URL) {
            throw new Error("Mongo_URL environment variable is missing");
        }

        // Check Existing Connection
        if (mongoose.connection.readyState === 1) {
            return mongoose.connection;
        }

        // Reuse Existing Connection Attempt
        if (!connectionPromise) {
            connectionPromise = mongoose.connect(Mongo_URL)
                .then(() => {
                    console.log("MongoDB Connected Successfully");
                    return mongoose.connection;
                })
                .catch((error) => {
                    connectionPromise = null;
                    throw error;
                });
        }

        return await connectionPromise;

    } catch (error) {
        console.error("MongoDB Connection Failed:", error.message);

        // Pass error to the caller instead of terminating Node.js
        throw error;
    }
};

module.exports = connectdb;
