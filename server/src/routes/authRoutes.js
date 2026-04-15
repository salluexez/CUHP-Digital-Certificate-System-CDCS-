const express = require("express");
const { loginValidation, login, me } = require("../controllers/authController");
const { requireAuth } = require("../middleware/authMiddleware");
const { validate } = require("../middleware/validateMiddleware");

const router = express.Router();

router.post("/login", loginValidation, validate, login);
router.get("/me", requireAuth, me);

module.exports = router;
