const mongoose = require("mongoose");

const connectDb = async () => {
  try {

    await mongoose.connect(process.env.MONGO_DB_URL);

    console.log("✅ DB Connected");

  } catch (error) {

    console.log("❌ DB Error:", error.message);

    process.exit(1);
  }
};

module.exports = connectDb;