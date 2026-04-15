const path = require("path");
const dotenv = require("dotenv");

dotenv.config({
  path: path.resolve(process.cwd(), "server/.env"),
});

dotenv.config();

const env = {
  port: Number(process.env.PORT || 5000),
  mongoUri: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/cdcs",
  jwtSecret: process.env.JWT_SECRET || "change-me",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "1d",
  adminName: process.env.ADMIN_NAME || "CDCS Admin",
  adminEmail: process.env.ADMIN_EMAIL || "admin@cuhp.ac.in",
  adminPassword: process.env.ADMIN_PASSWORD || "ChangeMe123!",
  supabaseUrl: process.env.SUPABASE_URL || "",
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || "",
  supabaseBucketPdfs: process.env.SUPABASE_BUCKET_PDFS || "certificate-pdfs",
  supabaseBucketQrs: process.env.SUPABASE_BUCKET_QRS || "certificate-qrs",
  frontendVerifyBaseUrl:
    process.env.FRONTEND_VERIFY_BASE_URL || "http://localhost:5173/verify",
};

module.exports = env;
