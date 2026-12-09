import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable("cart", (table) => {
    table.increments("id").primary();
    table
      .string("added_by")
      .references("email")
      .inTable("users")
      .withKeyName("fk_added_by")
      .onDelete("CASCADE")
      .onUpdate("CASCADE");
    table
      .uuid("product_id")
      .references("id")
      .inTable("products")
      .withKeyName("fk_product_id")
      .onDelete("CASCADE")
      .onUpdate("CASCADE");
    table.integer("count").defaultTo(1);
    table.decimal("total_price", 10, 2);
    table.string("size").defaultTo("");
    table.timestamps(true, true);
    table.index(["added_by", "product_id"], "idx_added_by_product_id");
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.table("cart", (table) => {
    table.dropForeign("added_by", "fk_added_by");
    table.dropForeign("product_id", "fk_product_id");
  });
  await knex.schema.dropTable("cart");
}
