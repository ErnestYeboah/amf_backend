import type { Knex } from "knex";
import { productData, productImages } from "./data/product_data.js";

export async function seed(knex: Knex): Promise<void> {
  // Deletes ALL existing entries
  await knex("products").del();
  await knex("product_images").del();

  // Inserts seed entries
  await knex("products").insert(productData);
  await knex("product_images").insert(productImages);
}
