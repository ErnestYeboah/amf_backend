import pino from "pino";

const isDev = process.env.NODE_ENV !== "production";

const logger = pino({
  level: process.env.LOG_LEVEL || (isDev ? "debug" : "info"),

  // Remove sensitive data
  redact: {
    paths: [
      "req.headers.authorization",
      "req.headers.cookie",
      "password",
      "body.password",
      "body.token",
      "body.refreshToken",
      "creditCard",
      "ssn",
    ],
    remove: true,
  },

  // Pretty logs only in development
  ...(isDev && {
    transport: {
      target: "pino-pretty",
      options: {
        colorize: true,
        translateTime: "SYS:standard",
        ignore: "pid,hostname",
      },
    },
  }),

  base: {
    env: process.env.NODE_ENV,
    service: "amf_backend", // ← change this
  },
});

export default logger;
