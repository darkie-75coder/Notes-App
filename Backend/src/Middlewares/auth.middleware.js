const jwt = require("jsonwebtoken");
const config = require("../Config/config");

async function auth(req, res, next) {
  try {
    const token = req.cookies.Token;

    if (!token) {
      return res.json({
        success: false,
        message: "You are not logged in. ❌",
      });
    }

    const decoded = jwt.verify(token, config.JWT_SECRET);

    req.userId = decoded.id;

    next();
  } catch (err) {
    res.json({
      success: false,
      message: "Your token is invalid ❌",
    });
  }
}

module.exports = auth;
