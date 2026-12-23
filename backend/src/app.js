import express from "express";
import cors from "cors";
import "dotenv/config";
import cookieParser from "cookie-parser";
import rateLimit, { ipKeyGenerator } from "express-rate-limit";
import aiRoutes from "./routes/ai-routes.js";
import userRoutes from "./routes/userRoutes.js";
import { connectDB } from "./config/db.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cookieParser());

app.use(cors({
  origin: (origin, callback) => callback(null, origin || true),
  credentials: true,
}));


const aiRateLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => {
    if (req.user?.id) {
      return `user-${req.user.id}`;
    }

    return ipKeyGenerator(req);
  },
  message: {
    error: "Too many AI requests. Please slow down.",
  },
});



app.use("/api/users", userRoutes);
app.use("/api/ai", aiRateLimiter, aiRoutes);

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "CodeLens API is running" });
});



connectDB();


app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});




