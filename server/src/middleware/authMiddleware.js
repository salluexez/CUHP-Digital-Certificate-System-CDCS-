const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");
const env = require("../config/env");

async function requireAuth(req, _res, next) {
  try {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7)
      : null;

    if (!token) {
      const error = new Error("Authentication required.");
      error.statusCode = 401;
      throw error;
    }

    const payload = jwt.verify(token, env.jwtSecret);
    const admin = await Admin.findById(payload.sub).lean();

    if (!admin || !admin.isActive) {
      const error = new Error("Admin account not found.");
      error.statusCode = 401;
      throw error;
    }

    req.user = admin;
    next();
  } catch (error) {
    error.statusCode = error.statusCode || 401;
    next(error);
  }
}

module.exports = { requireAuth };
