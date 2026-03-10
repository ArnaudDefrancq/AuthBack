import express from "express";
import 'dotenv/config';
import { Database } from "./Database/Database.js";

const app = express();
const PORT = process.env.PORT_SERVER;


app.use(express.json())
app.use(express.urlencoded({extended: true}))

// Route init
app.get("/", (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Hello from the express server",
    });
});

// Ecoute du serveur
async function startServer() {
    try {
        // On initialise le pool UNE SEULE FOIS ici
        await Database.initPool(); 
        console.log("✅ Database pool initialized");

        app.listen(3000, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("❌ Failed to start server:", error);
        process.exit(1);
    }
} 

startServer();