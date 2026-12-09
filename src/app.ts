import express from "express";
import type { Request, Response, NextFunction } from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { env } from "./env.js";
import { pinoLogger } from "./middleware/pinoLogger.js";
import { healthCheck } from "./controllers/healthCheck.js";
import { sessionStore } from "./config/sessionStoreConfig.js";
import { getCsrfToken } from "./controllers/getCsrfToken.js";
import { doubleCsrfProtection } from "./config/csrfConfig.js";
import authRoute from "./routes/authRoutes.js";
import productRoute from "./routes/productRoute.js";
import favoriteRoute from "./routes/favoriteRoute.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isProduction = env.nodeEnv === "production";

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));
app.use(express.urlencoded({ extended: false }));
app.use(helmet());
app.use(cookieParser());
app.use(
  cors({
    allowedHeaders: ["Content-Type", "x-csrf-token"],
    credentials: true,
    methods: ["POST", "PUT", "PATCH", "GET", "DELETE"],
    origin: isProduction ? env.frontendUrl : "http://localhost:5173",
  }),
);
app.disable("x-powered-by");
app.set("trust proxy", 1);
app.use(pinoLogger);
app.use(sessionStore);

app.get("/csrf", getCsrfToken);
app.get("/health", healthCheck);
app.use("/api", doubleCsrfProtection);
app.use("/api", productRoute);
app.use("/api", favoriteRoute);
app.use("/api/auth", authRoute);

app.get("/", (req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

app.use((_, res) => {
  res.sendFile(path.join(__dirname, "views", "notfound.html"));
});

app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
  if ((err as { code: "EBADCSRFTOKEN" }).code === "EBADCSRFTOKEN")
    return res.status(403).json({ message: "CSRF FAILED" });

  if (res.headersSent)
    return res
      .status(500)
      .json({ message: "Cannot set headers fater they are sent to client" });

  const message =
    err instanceof Error
      ? err.message
      : "Server is not responding, please try again later";
  return res.status(500).json({ message });
});

export default app;
