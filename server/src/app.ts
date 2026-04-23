import { authSession } from "./middleware/authSession";
import { rateLimit } from "express-rate-limit";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import morgan from "morgan";
import authRoutes from "./routes/authRoutes";
import userRoutes from "./routes/userRoutes";
import appointmentRoutes from "./routes/appointmentRoutes";
import entryRoutes from "./routes/entryRoutes";
import summaryRoutes from "./routes/summaryRoutes";
import aiRoutes from "./routes/aiRoutes";
import notificationRoutes from "./routes/notificationRoutes";

const app = express();

app.set("trust proxy", 1);

const allowedOrigin = process.env.CLIENT_URL || "http://localhost:5173";

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: "Too many authentication attempts. Please try again later.",
  },
});

app.use(
  helmet({
    crossOriginResourcePolicy: false,
  })
);

app.use(
  cors({
    origin: allowedOrigin,
    credentials: true,
  })
);

app.use(compression());

if (process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    message: "API is running",
  });
});

app.use("/auth", authLimiter, authRoutes);

app.use(authSession);

app.use("/api/users", userRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/entries", entryRoutes);
app.use("/api/summaries", summaryRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/notifications", notificationRoutes);

app.use((_req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});

app.use(
  (
    error: unknown,
    _req: express.Request,
    res: express.Response,
  ) => {
    console.error(error);

    res.status(500).json({
      message: "Internal server error",
    });
  }
);

export default app;
