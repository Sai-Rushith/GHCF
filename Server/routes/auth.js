const express = require("express");
const router = express.Router();

const {
  signup,
  login,
  logout,
  getMe,
  sendotp,
  resetpasswordOtp,
  verifyResetOtp,
  resetPassword,
  googleAuth,
} = require("../controllers/Auth");

const { auth } = require("../middlewares/auth");

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);

router.get("/me", auth, getMe);
router.post("/sendotp", sendotp);

router.post("/forgot-password", resetpasswordOtp);
router.post("/verify-otp", verifyResetOtp);
router.post("/reset-password", resetPassword);
router.post("/google-auth", googleAuth);

module.exports = router;
