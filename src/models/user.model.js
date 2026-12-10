import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: {
    type: String,
    minlength: [6, "Password must be contain more than 6 characters."],
    maxlength: [32, "Password cannot be more than 32 characters."],
    select: false,
  },
  phone: String,
  accountVerified: { type: Boolean, default: false },
  verificationCode: Number,
  verificationCodeExpire: Date,
  resetpasswordToken: String,
  resetpasswordExpire: Date,
  accountAt: {
    type: Date,
    default: Date.now(),
  },
});

userSchema.pre("save", async function () {
  if (!this.isModified("password")) {
    return;
  }

  this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.comparePassword = async function (enterPassword) {
  return await bcrypt.compare(enterPassword, this.password);
};

userSchema.methods.generateVerificationCode = function () {
  function generateRandomFiveDigits() {
    const firstDigit = Math.floor(Math.random() * 9) + 1;
    const remainingDigits = Math.floor(Math.random() * 10000)
      .toString()
      .padStart(4, 0);

    return parseInt(firstDigit + remainingDigits);
  }

  this.verificationCode = generateRandomFiveDigits();
  this.verificationCodeExpire = Date.now() + 5 * 60 * 1000;
  return this.verificationCode;
};

userSchema.methods.generateToken = async function () {
  return await jwt.sign({ id: this._id }, process.env.JWT_SECRET_KEY, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};

const userModle = new mongoose.model("User", userSchema);

export default userModle;
