import type { Request, Response, NextFunction } from "express";
import type {
  AuthUser,
  Permissions,
  PermissionScope,
  Role,
} from "../utils/types.js";
import knex from "../config/knexConfig.js";
import type { User } from "../utils/zod_types.js";
type Action = "create" | "update" | "read" | "delete";

export const requirePermission = (
  collection: string,
  action: Action,
  role?: User["role"],
) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const authUser = (req as AuthUser).authUser;

      if (role && authUser.role !== role) {
        return res.status(403).json({ message: "You do not have permission" });
      }

      const foundPermissions = await knex<Permissions>("permissions")
        .where("role", authUser.role)
        .andWhereILike("collection", collection)
        .first();
      if (!foundPermissions || !foundPermissions[action]) {
        return res.status(403).json({ message: "You do not have permission" });
      }

      (req as PermissionScope).permissionScope = {
        own_only: foundPermissions.own_only,
        collection: foundPermissions.collection,
      };
      next();
    } catch (e) {
      next(e);
    }
  };
};
