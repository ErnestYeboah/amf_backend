import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable("products", (table) => {
    table.uuid("id").primary().notNullable();
    table.string("product_name").notNullable();
    table.string("description", 800).notNullable();
    table.decimal("price", 6, 2).notNullable();
    table.text("image_url");
    table.smallint("stock").defaultTo(5);
    table.index("product_name", "idx_product_name");
    table
      .enum("category", ["shoes", "clothing", "accessories", "watches"])
      .defaultTo("shoes");
    table.timestamps(true, true);
  });

  await knex.schema.createTable("product_images", (table) => {
    table.uuid("id").primary();
    table
      .uuid("product_id")
      .references("id")
      .inTable("products")
      .withKeyName("fk_product")
      .onDelete("CASCADE");
    table.text("image_url");
    table.text("alt");
    table.timestamps(true, true);
    table.index("product_id");
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.table("product_images", (table) => {
    table.dropForeign("product_id", "fk_product");
  });
  await knex.schema.dropTable("product_images");
  await knex.schema.dropTable("products");
}
