
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectdb = require("./config/db");
const itemRoutes = require("./routes/itemRoutes");

const app = express();
const PORT = Number(process.env.PORT) || 5000;

// Frontend Configuration
const frontendOrigin = (
    process.env.Frontend_URL || "http://localhost:3000"
).replace(/\/+$/, "");

// Middleware
app.use(cors({
    origin: frontendOrigin
}));

app.use(express.json());

// Root Route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend Server is Running Successfully!"
    });
});

// Health Check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "API is Working!"
    });
});

// MongoDB Connection Cache
let dbPromise = null;

async function ensureDB() {
    if (!dbPromise) {
        dbPromise = connectdb().catch(error => {
            dbPromise = null;
            throw error;
        });
    }

    return dbPromise;
}

// Items API - Connect Database Before Processing
app.use("/api/items", async (req, res, next) => {
    try {
        await ensureDB();
        next();
    } catch (error) {
        next(error);
    }
}, itemRoutes);

// Error Handler
app.use((error, req, res, next) => {
    console.error("Backend Error:", error.message);

    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
});

// IMPORTANT: Export Express Application for Vercel
module.exports = app;

// Local Development Only
if (require.main === module) {
    async function StartServer() {
        try {
            await ensureDB();

            app.listen(PORT, () => {
                console.log(
                    `Backend Server is Running On http://localhost:${PORT}`
                );
            });

        } catch (error) {
            console.error("Server Connection Failed:", error.message);
            process.exit(1);
        }
    }

    StartServer();
}