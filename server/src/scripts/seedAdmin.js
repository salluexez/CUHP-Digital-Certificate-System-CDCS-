const { connectDb } = require("../config/db");
const { createOrUpdateSeedAdmin } = require("../services/authService");

async function run() {
  try {
    await connectDb();
    const admin = await createOrUpdateSeedAdmin();
    console.log(`Seeded admin: ${admin.email}`);
    process.exit(0);
  } catch (error) {
    console.error("Failed to seed admin", error);
    process.exit(1);
  }
}

run();
