import { doubleCsrf } from "csrf-csrf";
import { env } from "../env.js";
import type { Request } from "express";

const isProduction = env.nodeEnv === "production";

export const { doubleCsrfProtection, generateCsrfToken } = doubleCsrf({
  getSecret: () => env.csrfSecret || "",
  size: 16,
  getSessionIdentifier: (req: Request) =>
    String(req.session?.id || req.session?.user || req.ip) || "",
  cookieName: isProduction ? "__Host-csrf-token" : "csrf-token",
  cookieOptions: {
    httpOnly: true,
    secure: isProduction,
    maxAge: 24 * 60 * 1000,
    path: "/",
    sameSite: isProduction ? "none" : "strict",
  },
  getCsrfTokenFromRequest: (req: Request) => req.headers["x-csrf-token"],
});
