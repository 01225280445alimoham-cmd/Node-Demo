const usersData = require("../models/user.model.js");
const httpStatusText = require("../utils/httpStatusText.js");
const { validationResult } = require("express-validator");
const asyncWrapper = require("../middleware/asyncWrapper.js");
const errorHandler = require("../utils/appError.js");
const bcrypt = require("bcrypt");
var jwt = require("jsonwebtoken");

const getAllUsers = asyncWrapper(async (req, res) => {
  const query = req.query;
  const limit = parseInt(query.limit) || 10;
  const page = parseInt(query.page) || 1;
  const skip = (page - 1) * limit;

  const users = await usersData
    .find({}, { __v: false, password: false })
    .limit(limit)
    .skip(skip);
  res.status(200).json({ status: httpStatusText.SUCCESS, data: users });
});

const getUser = asyncWrapper(async (req, res, next) => {
  const user = await usersData.findById(req.params.userId);

  if (user === null) {
    const error = errorHandler.createError(
      "User not found",
      404,
      httpStatusText.FAIL,
    );
    return next(error);
  }

  res.status(200).json({ status: httpStatusText.SUCCESS, data: user });
});

const adduser = asyncWrapper(async (req, res, next) => {
  const errors = validationResult(req);

  const oldUser = await usersData.findOne({ email: req.body.email });

  if (oldUser) {
    const error = errorHandler.createError(
      "User email already exists",
      409,
      httpStatusText.FAIL,
    );
    return next(error);
  }

  if (!errors.isEmpty()) {
    const error = errorHandler.createError(
      errors.array(),
      400,
      httpStatusText.FAIL,
    );
    return next(error);
  }

  const { name, age, email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = new usersData({
    name,
    age,
    email,
    password: hashedPassword,
  });

  await newUser.save();

  res.status(201).json({ status: httpStatusText.SUCCESS, data: newUser });
});

const updateUser = asyncWrapper(async (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const error = errorHandler.createError(
      errors.array(),
      400,
      httpStatusText.FAIL,
    );
    return next(error);
  }
  const data = await usersData.findByIdAndUpdate(req.params.userId, req.body, {
    returnDocument: "after",
  });

  res.status(200).json({ status: httpStatusText.SUCCESS, data: data });
});

const deleteUser = asyncWrapper(async (req, res, next) => {
  const data = await usersData.findByIdAndDelete(req.params.userId);

  res.status(200).json({ status: httpStatusText.SUCCESS, data: data });
});

const loginUser = asyncWrapper(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    const error = errorHandler.createError(
      "Email and password are required",
      400,
      httpStatusText.FAIL,
    );
    return next(error);
  }

  const user = await usersData.findOne({ email });

  if (!user) {
    const error = errorHandler.createError(
      "Invalid email or password",
      401,
      httpStatusText.FAIL,
    );
    return next(error);
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    const error = errorHandler.createError(
      "Invalid email or password",
      401,
      httpStatusText.FAIL,
    );
    return next(error);
  }

  const token = await jwt.sign(
    { userId: user._id, email: user.email },
    process.env.SECRET_KEY,
    {
      expiresIn: "30m",
    },
  );
  res.status(200).json({ status: httpStatusText.SUCCESS, data: { token } });
});

module.exports = {
  getAllUsers,
  getUser,
  adduser,
  loginUser,
  updateUser,
  deleteUser,
};
