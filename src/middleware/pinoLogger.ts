import { pinoHttp } from "pino-http";
import logger from "../config/pinoConfig.js";
import type { Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";

export const pinoLogger = pinoHttp({
  logger,

  // Generate request ID
  genReqId: (req: Request) => {
    return (req.headers["x-request-id"] as string) || uuidv4();
  },

  customLogLevel: (_req: Request, res: Response, err: unknown) => {
    if (res.statusCode >= 500 || err) return "error";
    if (res.statusCode >= 400) return "warn";
    return "info";
  },

  customSuccessMessage: (req: Request, res: Response) => {
    return `${req.method} ${req.url} → ${res.statusCode}`;
  },

  customErrorMessage: (req: Request, res: Response, err: unknown) => {
    return `${req.method} ${req.url} → ${res.statusCode} - ${err instanceof Error ? err.message : ""}`;
  },

  serializers: {
    req(req: Request & { remoteAddress: string }) {
      return {
        id: req.id,
        method: req.method,
        url: req.url,
        query: req.query,
        remoteAddress: req.remoteAddress,
        userAgent: req.headers["user-agent"],
      };
    },
    res(res: Response) {
      return {
        statusCode: res.statusCode,
      };
    },
  },
});
