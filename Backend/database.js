const mongoose = require("mongoose");

const connectdatabase = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/mintra");
    console.log("Database Connected Successfully ✅");
  } catch (error) {
    console.log("Database Connection Failed ❌");
    process.exit(1);
  }
  console.log("Connected DB:", mongoose.connection.name);
};

module.exports = connectdatabase;   // ⚠ function call nahi karna
