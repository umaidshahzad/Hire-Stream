const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
require("dotenv").config();

// Import Routes
const routes = require("./routes/routes");

const app = express();

//  MIDDLEWARE 

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({
            origin: "http://localhost:5174", 
        credentials: true,               
        methods: ["GET", "POST", "PUT", "DELETE","PATCH"],
        allowedHeaders: ["Content-Type", "Authorization"]
}))

//  ROUTES 
app.use("/api", routes);

//  HEALTH CHECK 
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Server is running",
        timestamp: new Date().toISOString()
    });
});

// = 404 HANDLER 
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

//  ERROR HANDLER
app.use((err, req, res, next) => {
    console.error("Error:", err);
    res.status(500).json({
        success: false,
        message: "Internal server error",
        error: process.env.NODE_ENV === "development" ? err.message : "Something went wrong"
    });
});

// ==================== SERVER SETUP ====================
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`
    ╔═══════════════════════════════════════╗
    ║   HR Project Server Started!          ║
    ║   Port: ${PORT}                           ║
    ║   Environment: ${process.env.NODE_ENV || "development"}           ║
    ╚═══════════════════════════════════════╝
    `);
});

module.exports = app;
