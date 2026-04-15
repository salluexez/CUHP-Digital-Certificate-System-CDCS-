const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");
const env = require("../config/env");

async function createOrUpdateSeedAdmin() {
  const passwordHash = await bcrypt.hash(env.adminPassword, 10);

  const admin = await Admin.findOneAndUpdate(
    { email: env.adminEmail.toLowerCase() },
    {
      name: env.adminName,
      email: env.adminEmail.toLowerCase(),
      passwordHash,
      role: "admin",
      isActive: true,
    },
    {
      new: true,
      upsert: true,
      setDefaultsOnInsert: true,
    },
  );

  return admin;
}

function signToken(admin) {
  return jwt.sign(
    {
      sub: admin._id.toString(),
      role: admin.role,
      email: admin.email,
    },
    env.jwtSecret,
    {
      expiresIn: env.jwtExpiresIn,
    },
  );
}

async function authenticateAdmin(email, password) {
  const admin = await Admin.findOne({ email: email.toLowerCase() });

  if (!admin || !admin.isActive) {
    return null;
  }

  const isValid = await bcrypt.compare(password, admin.passwordHash);

  if (!isValid) {
    return null;
  }

  admin.lastLoginAt = new Date();
  await admin.save();

  return admin;
}

module.exports = {
  authenticateAdmin,
  createOrUpdateSeedAdmin,
  signToken,
};
