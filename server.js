const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectdb = require("./config/db");
const itemRoutes = require("./routes/itemRoutes");

const app = express();
const PORT = Number(process.env.PORT) || 5000;

const frontendOrigin = (process.env.Frontend_URL || "http://localhost:3000").replace(/\/+$/, "");

app.use(cors({
    origin: frontendOrigin
}));

app.use(express.json());
app.use("/api/items", itemRoutes);

async function StartServer(){
    try {
        await connectdb();

        app.listen(PORT,()=>{
            console.log(`Backend Server is Running On ${PORT}`);
        });
    } catch (error){
        console.log("Server Connection Failed", error.message);
        process.exit(1);
    }
}
StartServer();