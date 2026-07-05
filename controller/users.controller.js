const usersData = require("../models/user.model.js");
const httpStatusText = require("../utils/httpStatusText.js");
const { validationResult } = require("express-validator");
const asyncWrapper = require("../middleware/asyncWrapper.js");
const errorHandler = require("../utils/appError.js");

const getAllUsers = asyncWrapper(async (req, res) => {
  const query = req.query;
  const limit = parseInt(query.limit) || 10;
  const page = parseInt(query.page) || 1;
  const skip = (page - 1) * limit;

  const users = await usersData
    .find({}, { __v: false })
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

  if (!errors.isEmpty()) {
    const error = errorHandler.createError(
      errors.array(),
      400,
      httpStatusText.FAIL,
    );
    return next(error);
  }

  const newUser = new usersData(req.body);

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

module.exports = {
  getAllUsers,
  getUser,
  adduser,
  updateUser,
  deleteUser,
};
