// src/server.ts
import express from "express";
import helmet from "helmet";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

import authRoutes from "./routes/auth";
import puzzleRoutes from "./routes/puzzle";

const app = express();

app.use(helmet());
app.use(
    cors({
        origin: "https://gdg-kryptex-quest.web.app",
        credentials: true,
    })
);
app.use(express.json({ limit: "10kb" }));

app.use((req, res, next) => {
    const ip =
        (req.headers["x-forwarded-for"] as string) || req.socket.remoteAddress;

    const start = Date.now();

    res.on("finish", () => {
        const duration = Date.now() - start;
        console.log(
            `[${new Date().toISOString()}] ${req.method} ${req.originalUrl} → ${res.statusCode} from ${ip} (${duration}ms)`
        );
    });

    next();
});

// API routes
app.use("/api", authRoutes);
app.use("/api/puzzle", puzzleRoutes);

app.get("/", (req, res) => res.send("API is running"))

const PORT = Number(process.env.PORT) || 4000;
app.listen(PORT, "0.0.0.0", () => console.log(`Server started on port ${PORT}`));

export default app;