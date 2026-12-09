import type { Request, Response, NextFunction } from "express";
import {
  LoginCredential,
  OtpPayload,
  type Otp,
  type User,
} from "../utils/zod_types.js";
import { fromZodError } from "zod-validation-error";
import knex from "../config/knexConfig.js";
import crypto from "node:crypto";
import { sendEmail } from "../services/nodemailer/nodemailer.js";
import logger from "../config/pinoConfig.js";
import { generateCsrfToken } from "../config/csrfConfig.js";

const html = (otp: string) => `<div>
<p>
Keep this code private.
</p>
<p>
Never share this code with another person, even if they claim to be Microsoft support. They may be trying to sign in to your account.
Only enter this code in the Microsoft website or app where you requested it.
</p>

<p>
Your sign-in code is: <span style="font-size: 25px">${otp}</span>.
</p> 
<br>
<p>
This code expires in 15 minutes
If you didn't request this code, don't use it. Review your recent activity to help secure your account.
</p>

</div>`;

export const sendLoginOtp = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { data, success, error } = LoginCredential.safeParse(req.body);

    if (!success)
      return res.status(400).json({ message: fromZodError(error).message });

    const { email } = data;

    const otp = crypto.randomInt(100000, 900000).toString();
    const otp_expiration = new Date(Date.now() + 15 * 60 * 1000);

    await knex.transaction(async (trx) => {
      const existingToken = await trx<Otp>("otp_token")
        .where("requested_by", email)
        .first();
      if (existingToken) {
        await trx<Otp>("otp_token")
          .where("requested_by", email)
          .update({ otp, otp_expiration });
      } else {
        await trx<Otp>("otp_token").insert({
          otp,
          otp_expiration,
          requested_by: email,
        });
      }
    });

    try {
      await sendEmail({
        to: email,
        html: html(otp),
      });
    } catch (e) {
      logger.error({ message: "Node mailer not responding", e });
      return res.status(500).json({ message: "Could not send otp" });
    }

    return res.status(200).json({ message: "Confirm otp to login" });
  } catch (e) {
    logger.error({ message: "Could not send otp", e });
    next(e);
  }
};

export const verifyAndLoginUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { data, success, error } = OtpPayload.safeParse(req.body);
    if (!success)
      return res.status(400).json({ message: fromZodError(error).message });
    const { otp, requested_by } = data;

    const validationError = await knex.transaction(async (trx) => {
      const foundOtpObject = await trx<Otp>("otp_token")
        .where("requested_by", requested_by)
        .first();

      if (!foundOtpObject) {
        return { status: 403, message: "User does not exist" } as const;
      }

      if (new Date() > new Date(foundOtpObject.otp_expiration as Date)) {
        await trx<Otp>("otp_token").where("requested_by", requested_by).del();
        return { status: 403, message: "Otp expired" } as const;
      }

      if (otp !== foundOtpObject.otp) {
        return { status: 403, message: "Invalid otp " } as const;
      }

      const foundUser = await trx<User>("users")
        .where("email", requested_by)
        .first();
      if (!foundUser) {
        await trx<User>("users").insert({ email: requested_by });
      }

      return null;
    });

    if (validationError) {
      return res
        .status(validationError.status)
        .json({ message: validationError.message });
    }

    req.session.regenerate((regErr) => {
      if (regErr) return next(regErr);

      req.session.user = requested_by;

      req.session.save((saveErr) => {
        if (saveErr) return next(saveErr);
        const csrfToken = generateCsrfToken(req, res);
        return res.status(200).json({ csrfToken, message: "User logged in" });
      });
    });
  } catch (e) {
    logger.error({ message: "Could not log in user", e });
    next(e);
  }
};

export const logOut = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    req.session.destroy((err) => {
      if (err) return next(err);
      res.clearCookie("sid");
      logger.info({
        message: "User logged out successfully",
        user: req.session.user,
      });
      return res.status(200).json({ message: "User logged out" });
    });
  } catch (e) {
    logger.error({ message: "Could not log out user", e });
    next(e);
  }
};
