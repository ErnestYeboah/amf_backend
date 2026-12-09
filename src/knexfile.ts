import type { Knex } from "knex";
import { env } from "./env.js";

export const config: Record<string, Knex.Config> = {
  development: {
    client: "pg",
    connection: {
      database: env.database,
      user: env.dbUser,
      password: env.dbPassword,
      host: env.dbHost,
      port: Number(env.dbPort),
    },
    pool: {
      min: 2,
      max: 10,
    },
    migrations: {
      tableName: "knex_migrations",
      directory: "./services/db/migrations",
      extension: "ts",
    },
    seeds: {
      directory: "./services/db/seeders",
      extension: "ts",
    },
  },

  production: {
    client: "pg",
    connection: {
      database: env.database,
      user: env.dbUser,
      password: env.dbPassword,
      host: env.dbHost,
      port: Number(env.dbPort),
    },
    pool: {
      min: 2,
      max: 10,
    },
    migrations: {
      tableName: "knex_migrations",
      directory: "./services/db/migrations",
      extension: "js",
    },
    seeds: {
      directory: "./services/db/seeders",
      extension: "js",
    },
  },
};

export default config;
