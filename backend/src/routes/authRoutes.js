const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');
const validateMiddleware = require('../middlewares/validateMiddleware');
const { registerSchema, loginSchema } = require('../validators/authValidator');

router.post('/register', validateMiddleware(registerSchema), register);
router.post('/login', validateMiddleware(loginSchema), login);

module.exports = router;