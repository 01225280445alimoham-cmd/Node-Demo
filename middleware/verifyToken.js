const jwt = require("jsonwebtoken");
const errorHandler = require("../utils/appError.js");
const httpStatusText = require("../utils/httpStatusText.js");

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(" ")[1];
  if (!token) {
    const error = errorHandler.createError(
      "Token is required",
      401,
      httpStatusText.FAIL,
    );
    return next(error);
  }

  jwt.verify(token, process.env.SECRET_KEY, (err, decoded) => {
    if (err) {
      const error = errorHandler.createError(
        "Invalid token",
        401,
        httpStatusText.FAIL,
      );
      return next(error);
    }
    next();
  });
};
