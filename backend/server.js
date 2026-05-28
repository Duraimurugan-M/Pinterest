import compression from "compression";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import path from "path";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import morgan from "morgan";
import { fileURLToPath } from "url";
import { corsOptions } from "./config/cors.js";
import { connectDB } from "./config/db.js";
import { APP_ENV, IS_PRODUCTION } from "./constants/env.js";
import { errorHandler, notFound } from "./middleware/errorHandler.js";
import { mongoSanitizeRequest, xssSanitizeRequest } from "./middleware/sanitize.js";
import authRoutes from "./routes/auth.routes.js";
import postRoutes from "./routes/post.routes.js";
import userRoutes from "./routes/user.routes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, ".env") });

const app = express();
const port = process.env.PORT || 5000;

app.set("trust proxy", 1);
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);
app.use(compression());
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(mongoSanitizeRequest);
app.use(xssSanitizeRequest);
app.use(cookieParser());
app.use(cors(corsOptions));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: IS_PRODUCTION ? 300 : 1200,
    standardHeaders: "draft-7",
    legacyHeaders: false,
  })
);
app.use(morgan(IS_PRODUCTION ? "combined" : "dev"));

app.get("/api/health", (_req, res) => {
  res.json({ success: true, env: APP_ENV, uptime: process.uptime() });
});
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/users", userRoutes);
app.use(notFound);
app.use(errorHandler);

connectDB()
  .then(() => {
    app.listen(port, () => console.log(`API running on http://localhost:${port}`));
  })
  .catch((error) => {
    console.error("Failed to start server", error);
    process.exit(1);
  });
