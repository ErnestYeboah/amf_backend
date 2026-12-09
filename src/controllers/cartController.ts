import type { Request, Response, NextFunction } from "express";
import { CartSchema, type Cart } from "../utils/zod_types.js";
import { fromZodError } from "zod-validation-error";
import type { AuthUser, PermissionScope, Product } from "../utils/types.js";
import knex from "../config/knexConfig.js";

export const addItemToCart = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { data, success, error } = CartSchema.safeParse(req.body);
    const { email } = (req as AuthUser).authUser;
    if (!success)
      return res.status(400).json({ message: fromZodError(error).message });

    const { count, product_id, size } = data;
    const product = await knex<Product>("products")
      .where("id", product_id)
      .first();
    if (!product) return res.status(404).json({ message: "Product not found" });

    const total_price = Number(product.price) * count;

    const newCartItem: Omit<Cart, "id"> = {
      added_by: email,
      count,
      product_id,
      size,
      total_price: String(total_price),
    };

    const [cartItem] = await knex<Cart>("cart")
      .insert(newCartItem)
      .returning("*");
    return res.status(201).json({ data: cartItem });
  } catch (e) {
    next(e);
  }
};

export const getCartItems = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email } = (req as AuthUser).authUser;
    const { own_only } = (req as PermissionScope).permissionScope;

    const query = knex<Cart>("cart").select("*");
    if (own_only) {
      query.andWhere("added_by", email);
    }

    const cartProducts = await query;
    if (cartProducts.length === 0) return res.status(200).json({ data: [] });

    return res.status(200).json({ data: cartProducts });
  } catch (e) {
    next(e);
  }
};

export const removeItemFromCart = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email } = (req as AuthUser).authUser;
    const { own_only } = (req as PermissionScope).permissionScope;
    const id = Number(req.params.id);
    const query = knex<Cart>("cart").where("id", id);
    if (own_only) {
      query.andWhere("added_by", email).first();
    }

    const cartProduct = await query.first();
    if (!cartProduct)
      return res.status(404).json({ message: "Product not found" });
    await query.del();
    return res.status(200).json({ data: cartProduct });
  } catch (e) {
    next(e);
  }
};

export const updateCartItemValues = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email } = (req as AuthUser).authUser;
    const { own_only } = (req as PermissionScope).permissionScope;
    const id = Number(req.params.id);

    const { count, size } = req.body as Cart;

    const query = knex<Cart>("cart").where("id", id);
    if (own_only) {
      query.andWhere("added_by", email).first();
    }

    const cartProduct = await query.first();
    if (!cartProduct)
      return res.status(404).json({ message: "Product not found" });
    const [updatedItem] = await query.update({ count, size }).returning("*");
    return res.status(200).json({ data: updatedItem });
  } catch (e) {
    next(e);
  }
};
