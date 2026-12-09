import type { Request, Response, NextFunction } from "express";
import knex from "../config/knexConfig.js";
import type { User } from "../utils/zod_types.js";
import logger from "../config/pinoConfig.js";
import type { AuthUser } from "../utils/types.js";

export const requireAuth = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user = req.session.user;
    if (!user) return res.status(401).json({ message: "Unauthorized" });

    const foundUser = await knex<User>("users").where("email", user).first();
    if (!foundUser) {
      return res.status(404).json({ message: "User does not exist" });
    }

    (req as AuthUser).authUser = { email: user, role: foundUser.role };
    logger.info(`${user} authorization passed`);
    next();
  } catch (e) {
    logger.error({ message: "could not authorized user", e });
    next(e);
  }
};
