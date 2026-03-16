const bcrypt = require("bcryptjs");
const connectDatabase = require("./database");
const User = require("./models/User");

const seedAdmin = async () => {
  try {
    // Database connect
    await connectDatabase();

    const adminExists = await User.findOne({ role: "admin" });

    if (adminExists) {
      console.log("✅ Admin already exists");
      process.exit();
    }

    await User.create({
      name: "Super Admin",
      email: "admin@gmail.com",
      password: "admin123", // pre-save hook automatically hash karega
      role: "admin",
    });

    console.log("🔥 Admin Created Successfully");
    process.exit();
  } catch (error) {
    console.error("❌ Error creating admin:", error);
    process.exit(1);
  }
};

seedAdmin();