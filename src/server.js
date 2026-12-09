import express from "express";
import dotenv from "dotenv";

import connectDB from "./configs/db.js";
import catRoutes from "./routes/cat.route.js";

dotenv.config();

const app = express();

app.use(express.json());
connectDB();

app.use("/api", catRoutes);
app.get("/", (req, res) => {
    res.send("Cat Management API is running!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});