import rateLimit, { ipKeyGenerator } from "express-rate-limit";
import type { Request } from "express";

export const sendLoginOtpLimit = rateLimit({
  limit: 3,
  windowMs: 10 * 60 * 1000,
  message: { message: "RATE LIMIT" },
  standardHeaders: "draft-7",
  legacyHeaders: false,
  keyGenerator: (req: Request) => {
    const email = req.body?.email;
    if (email) return email;
    return ipKeyGenerator(req.ip as string);
  },
});
