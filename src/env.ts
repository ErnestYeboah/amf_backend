import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, "../.env") });

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export const env = {
  port: Number(process.env.PORT ?? 3005),
  database: required("DB_NAME"),
  dbPort: required("DB_PORT"),
  dbUser: required("DB_USER"),
  dbPassword: required("DB_PASSWORD"),
  dbHost: required("DB_HOST"),
  nodeEnv: required("NODE_ENV"),
  frontendUrl: required("FRONTEND_URL"),
  sessionSecret: required("SESSION_SECRET"),
  csrfSecret: required("CSRF_SECRET"),
  adminEmail: required("ADMIN_EMAIL"),
  adminRole: required("ADMIN_ROLE"),
  smtpHost: required("SMTP_HOST"),
  smtpPort: required("SMTP_PORT"),
  smtpUser: required("SMTP_USER"),
  smtpSecure: required("SMTP_SECURE"),
  smtpPassword: required("SMTP_PASSWORD"),
  smtpMailFrom: required("MAIL_FROM"),
  cloudinarySecret: required("CLOUDINARY_SECRET"),
  cloudinaryApiKey: required("CLOUD_API_KEY"),
  cloudinaryName: required("CLOUDINARY_NAME"),
  cloudinaryUrl: required("CLOUDINARY_URL"),

  //   redisUrl: required("REDIS_URL"),
};
