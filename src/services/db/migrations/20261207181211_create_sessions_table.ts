import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable("sessions", (table) => {
    table.string("sid").notNullable().primary();
    table.json("sess");
    table.timestamp("expire", { precision: 6 });
    table.index("expire", "idx_sess_expire");
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTable("sessions");
}
