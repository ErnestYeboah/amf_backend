import { Router } from "express";
import {
  logOut,
  sendLoginOtp,
  verifyAndLoginUser,
} from "../controllers/authController.js";
import { sendLoginOtpLimit } from "../middleware/authRateLimit.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();

router.post("/send-login-otp", sendLoginOtpLimit, sendLoginOtp);
router.post("/verify-login-otp", verifyAndLoginUser);
router.post("/logout", requireAuth, logOut);

export default router;
