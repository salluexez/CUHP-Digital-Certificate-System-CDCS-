const { body } = require("express-validator");
const { authenticateAdmin, signToken } = require("../services/authService");
const { success } = require("../utils/apiResponse");

const loginValidation = [
  body("email").isEmail().withMessage("Valid email is required."),
  body("password").notEmpty().withMessage("Password is required."),
];

async function login(req, res, next) {
  try {
    const admin = await authenticateAdmin(req.body.email, req.body.password);

    if (!admin) {
      const error = new Error("Invalid email or password.");
      error.statusCode = 401;
      throw error;
    }

    return success(res, 200, "Login successful.", {
      token: signToken(admin),
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    next(error);
  }
}

async function me(req, res) {
  return success(res, 200, "Admin profile loaded.", {
    admin: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
    },
  });
}

module.exports = { loginValidation, login, me };
