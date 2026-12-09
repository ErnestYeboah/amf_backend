import { Router } from "express";
import {
  addFavorite,
  getFavorites,
  removeFavoriteItem,
} from "../controllers/favoriteController.js";
import { requireAuth } from "../middleware/requireAuth.js";
import { requirePermission } from "../middleware/requirePermission.js";

const favoriteRoute = Router();

favoriteRoute.get(
  "/favorites",
  requireAuth,
  requirePermission("favorites", "read"),
  getFavorites,
);

favoriteRoute.post(
  "/favorites",
  requireAuth,
  requirePermission("favorites", "create"),
  addFavorite,
);
favoriteRoute.delete(
  "/favorites/:id",
  requireAuth,
  requirePermission("favorites", "delete"),
  removeFavoriteItem,
);

export default favoriteRoute;
