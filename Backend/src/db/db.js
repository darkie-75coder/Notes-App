const mongoose = require("mongoose");
const config = require("../Config/config");

const connectDB = async () => {
  try {
    await mongoose.connect(config.MONGO_URI);

    console.log("Database Connected! ✅");
  } catch (err) {
    console.log(err.message);
  }
};

module.exports = connectDB;
