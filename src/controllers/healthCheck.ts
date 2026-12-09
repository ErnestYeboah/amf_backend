import type { Request, Response } from "express";
import knex from "../config/knexConfig.js";

export const healthCheck = async (req: Request, res: Response) => {
  const health: any = {
    status: "ok",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV,
    checks: {
      server: { status: "ok" },
      database: { status: "unknown", responseTime: null },
    },
  };

  try {
    const dbStart = Date.now();
    await knex.raw("SELECT 1");
    const dbTime = Date.now() - dbStart;

    health.checks.database = {
      status: "ok",
      responseTime: `${dbTime}ms`,
    };

    return res.status(200).json(health);
  } catch (error) {
    health.status = "error";
    health.checks.database = {
      status: "failed",
      error: error instanceof Error ? error.message : "Unknown error",
    };

    return res.status(503).json(health);
  }
};
