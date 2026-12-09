import type { Request } from "express";
export type Role = {
  id?: number;
  role_type: "user" | "admin" | "editor";
  description: string;
};

export type Permissions = {
  id?: number;
  role: Role["role_type"];
  collection: string;
  create: boolean;
  read: boolean;
  update: boolean;
  delete: boolean;
  own_only: boolean;
};

export type AuthUser = Request & {
  authUser: { email: string; role: Role["role_type"] };
};
export type PermissionScope = Request & {
  permissionScope: { own_only: boolean; collection: string };
};

export type Product = {
  id: string;
  product_name: string;
  price: string;
  stock: number;
  description: string;
  image_url: string;
  category: "shoes" | "clothing" | "accessories" | "watches";
};

export type ProductImage = {
  id: string;
  image_url: string;
  alt: string;
  product_id: string;
};
