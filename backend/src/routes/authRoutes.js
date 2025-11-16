const express = require("express");
const router = express.Router();
const {
  register,
  login,
  loginGoogle,
} = require("../controllers/authController");
const validate = require("../middlewares/validateMiddleware");
const { registerSchema, loginSchema, googleLoginSchema } = require("../validators/authValidator");

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);
router.post("/google", validate(googleLoginSchema), loginGoogle);

module.exports = router;
