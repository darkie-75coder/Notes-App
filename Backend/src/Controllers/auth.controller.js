const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const config = require("../Config/config");
const userModel = require("../Models/user.model");

const register = async (req, res) => {
  const { username, email, password } = req.body;

  const isUserExists = await userModel.findOne({
    email,
  });

  if (isUserExists) {
    return res.json({
      message: "Email already exists ❌",
    });
  }

  const hashed = await bcrypt.hash(password, 10);

  const user = await userModel.create({
    username,
    email,
    password: hashed,
  });

  const token = jwt.sign(
    {
      id: user._id,
    },
    config.JWT_SECRET,
    {
      expiresIn: "7d",
    },
  );

  res.cookie("Token", token, {
    httpOnly: true,
    secure: config.NODE_ENV === "production",
    sameSite: config.NODE_ENV === "production" ? "none" : "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.json({
    success: true,
    message: "Registered Successfully ✅",
  });
};

const login = async (req, res) => {
  const { email, password } = req.body;

  const User = await userModel.findOne({
    email,
  });

  if (!User) {
    return res.json({
      success: false,
      message: "Inavlid Email ❌",
    });
  }

  const isMatch = await bcrypt.compare(password, User.password);

  if (!isMatch) {
    return res.json({
      success: false,
      message: "Incorrect Password",
    });
  }

  const token = jwt.sign(
    {
      id: User._id,
    },
    config.JWT_SECRET,
    {
      expiresIn: "7d",
    },
  );

  res.cookie("Token", token, {
    httpOnly: true,
    secure: config.NODE_ENV === "production",
    sameSite: config.NODE_ENV === "production" ? "none" : "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.json({
    success: true,
    message: "Successfully loged in ✅",
  });
};

module.exports = { register, login };
