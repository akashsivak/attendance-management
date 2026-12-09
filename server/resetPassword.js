
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/userModel");

const resetPassword = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);

    const email = "akash1@gmail.com";
    const newPassword = "Akash123@";

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    const user = await User.findOneAndUpdate(
      { email: email.toLowerCase(), role: "Admin" },
      { password: hashedPassword },
      { new: true }
    );

    if (!user) {
      console.log("Admin account not found!");
    } else {
      console.log("Admin password reset successfully!");
    }
  } catch (error) {
    console.error(error);
  } finally {
    await mongoose.disconnect();
  }
};

resetPassword();