import { Router } from "express";
import {
  addProduct,
  getProductById,
  getProducts,
  removeProduct,
  updateProduct,
} from "../controllers/productsController.js";
import { requireAuth } from "../middleware/requireAuth.js";
import { requirePermission } from "../middleware/requirePermission.js";

const productRoute = Router();

productRoute.get("/products", getProducts);
productRoute.get("/products/:id", getProductById);
productRoute.post(
  "/products",
  requireAuth,
  requirePermission("products", "create", "admin"),
  addProduct,
);
productRoute.put(
  "/products/:id",
  requireAuth,
  requirePermission("products", "update", "admin"),
  updateProduct,
);
productRoute.delete(
  "/products/:id",
  requireAuth,
  requirePermission("products", "delete", "admin"),
  removeProduct,
);

export default productRoute;
