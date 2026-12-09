import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable("roles", (table) => {
    table.increments("id").primary();
    table.enum("role_type", ["user", "admin", "editor"]).unique();
    table.string("description");
  });

  await knex.schema.createTable("permissions", (table) => {
    table.increments("id").primary();
    table
      .string("role")
      .references("role_type")
      .inTable("roles")
      .withKeyName("fk_role_type")
      .onDelete("CASCADE")
      .onUpdate("CASCADE");
    table.string("collection").notNullable();
    table.boolean("create").defaultTo(false);
    table.boolean("read").defaultTo(true);
    table.boolean("update").defaultTo(false);
    table.boolean("delete").defaultTo(false);
    table.boolean("own_only").defaultTo(true);
    table.unique(["role", "collection"]);
    table.index(["role", "collection"], "idx_collection_role");
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.table("permissions", (table) => {
    table.dropForeign("fk_role_type");
  });
  await knex.schema.dropTable("users");
  await knex.schema.dropTable("permissions");
}
