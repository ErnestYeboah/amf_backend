import nodemailer from "nodemailer";
import { env } from "../../env.js";

export const transporter = nodemailer.createTransport({
  host: env.smtpHost,
  port: Number(env.smtpPort) || 587,
  secure: env.smtpSecure === "true", // true for port 465, false for 587
  auth: {
    user: env.smtpUser,
    pass: env.smtpPassword,
  },
});

interface SendEmailOptions {
  to: string;
  subject?: string;
  text?: string;
  html?: string;
}

export async function sendEmail({
  to,
  subject = "Verify One Time Password",
  text,
  html,
}: SendEmailOptions) {
  const info = await transporter.sendMail({
    from: env.smtpMailFrom,
    to,
    subject,
    text,
    html,
  });

  return info;
}
