import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable("users", (table) => {
    table.increments("id").primary();
    table.string("email").unique().notNullable();
    table.timestamps(true, true);
    table.enum("role", ["user", "admin", "editor"]).defaultTo("user");
    table.index("email", "idx_email");
  });

  await knex.schema.createTable("otp_token", (table) => {
    table.string("requested_by");
    table.string("otp");
    table.timestamp("otp_expiration");
    table.timestamps(true, true);
    table.index("requested_by", "idx_requested_by");
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTable("users");
  await knex.schema.dropTable("otp_token");
}
