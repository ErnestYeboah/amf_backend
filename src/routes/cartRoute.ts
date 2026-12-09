import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth.js";
import { requirePermission } from "../middleware/requirePermission.js";
import {
  addItemToCart,
  getCartItems,
  removeItemFromCart,
  updateCartItemValues,
} from "../controllers/cartController.js";

const cartRoute = Router();

cartRoute.get(
  "/cart",
  requireAuth,
  requirePermission("cart", "read"),
  getCartItems,
);
cartRoute.post(
  "/cart",
  requireAuth,
  requirePermission("cart", "create"),
  addItemToCart,
);
cartRoute.put(
  "/cart/:id",
  requireAuth,
  requirePermission("cart", "update"),
  updateCartItemValues,
);
cartRoute.put(
  "/cart/:id",
  requireAuth,
  requirePermission("cart", "delete"),
  removeItemFromCart,
);
