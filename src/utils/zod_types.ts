import z from "zod";

export const LoginCredential = z.object({
  email: z.email().toLowerCase(),
});

export const OtpPayload = z.object({
  requested_by: z.email().toLowerCase(),
  otp: z.string().min(6).max(6),
});

export type Otp = z.infer<typeof OtpPayload> & {
  otp_expiration: Date | string | null;
};
export type User = z.infer<typeof LoginCredential> & {
  id: number;
  role: "user" | "admin" | "editor";
};

export const CreateProductSchema = z.object({
  product_name: z.string().trim(),
  price: z.coerce
    .string()
    .regex(
      /^\d+(\.\d{1,2})?$/,
      "Price must be a valid decimal number with up to 2 decimal places",
    ),
  stock: z.coerce.number().min(0),
  description: z.string().trim().max(200),
  category: z.enum(["shoes", "clothing", "accessories"]),
});

const uuidErrorMessage = (key: string) =>
  `Invalid UUID format for ${key} parameter`;

export const ParamIdSchema = z.uuid(uuidErrorMessage("id"));

export const FavoriteSchema = z.object({
  product_id: z.uuid(uuidErrorMessage("product_id")),
});

export const HistorySchema = FavoriteSchema;
export type Favorite = z.infer<typeof FavoriteSchema> & {
  id: number;
  added_by: string;
  created_at: Date | string | null;
  updated_at: Date | string | null;
};
export type History = z.infer<typeof HistorySchema> & {
  id: number;
  added_by: string;
  created_at: Date | string;
  updated_at: Date | string;
};

export const CartSchema = z.object({
  product_id: z.uuid(uuidErrorMessage("product_id")),
  count: z.coerce.number().int().gt(0),
  size: z.string().optional(),
});

export type Cart = z.infer<typeof CartSchema> & {
  id: number;
  added_by: string;
  total_price: string;
};
