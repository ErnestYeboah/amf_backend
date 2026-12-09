import type { Knex } from "knex";
import type { User } from "../../../utils/zod_types.js";
import { env } from "../../../env.js";

export async function seed(knex: Knex): Promise<void> {
  // Deletes ALL existing entries
  await knex("users").del();

  // Inserts seed entries
  await knex<User>("users").insert([
    { email: env.adminEmail, role: env.adminRole as User["role"] },
  ]);
}
