import express from "express";
import dotenv from "dotenv";
import { initDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLImiter.js";
import transactionsRoute from "./routes/transactionsRoute.js";
import job from "../cron.js";

dotenv.config();
const app = express();

if (true) {
    job.start();
}

// Middleware
app.use(express.json());
app.use(rateLimiter);
app.use("/api/transactions", transactionsRoute);

const PORT = process.env.PORT || 5001;

app.get("/api/health", (req, res) => {
    res.status(200).json({ status: 'OK' });
});

initDB().then(() => {
    app.listen(5001, () => {
        console.log(`Server is up and running with hotreload on port ${PORT}`);
    })
});