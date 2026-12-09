import session from "express-session";
import connectPg from "connect-pg-simple";
import { env } from "../env.js";

declare module "express-session" {
  interface Session {
    user: string;
  }
}

const pgStore = connectPg(session);
const isProduction = env.nodeEnv === "production";

const postgresObject = {
  database: env.database,
  user: env.dbUser,
  password: env.dbPassword,
  host: env.dbHost,
  port: Number(env.dbPort),
};

export const sessionStore = session({
  secret: env.sessionSecret || "",
  cookie: {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "strict",
    maxAge: 3 * 24 * 60 * 60 * 1000,
    path: "/",
  },
  name: "sid",
  resave: false,
  saveUninitialized: true,
  store: new pgStore({
    conObject: postgresObject,
    createTableIfMissing: false,
    tableName: "sessions",
  }),
});
