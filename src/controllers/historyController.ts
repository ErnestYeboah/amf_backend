import type { Request, Response, NextFunction } from "express";
import { HistorySchema, type History } from "../utils/zod_types.js";
import { fromZodError } from "zod-validation-error";
import type { AuthUser } from "../utils/types.js";
import knex from "../config/knexConfig.js";

export const addHistory = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { success, data, error } = HistorySchema.safeParse(req.body);
    const { email } = (req as AuthUser).authUser;
    if (!success)
      return res.status(400).json({ message: fromZodError(error).message });

    const { product_id } = data;
    const newHistory: Pick<History, "added_by" | "product_id"> = {
      added_by: email,
      product_id,
    };
    const [history] = await knex<History>("history")
      .insert(newHistory)
      .returning("*");
    return res.status(201).json({ data: history });
  } catch (e) {
    next(e);
  }
};

export const clearHistory = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    await knex("history").del();
  } catch (e) {
    next(e);
  }
};
