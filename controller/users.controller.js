const usersData = require("../models/user.model.js");
const httpStatusText = require("../utils/httpStatusText.js");
const { validationResult } = require("express-validator");

const getAllUsers = async (req, res) => {
  try {
    const users = await usersData.find({}, { __v: false });
    res.status(200).json({ status: httpStatusText.SUCCESS, data: users });
  } catch (e) {
    res.status(400).json({ status: httpStatusText.ERROR, data: e.message });
  }
};

const getUser = async (req, res) => {
  const user = await usersData.findById(req.params.userId);

  if (user === null) {
    return res.status(404).send({ status: httpStatusText.FAIL, data: null });
  }

  res.status(200).json({ status: httpStatusText.SUCCESS, data: user });
};

const adduser = async (req, res) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res
      .status(400)
      .json({ status: httpStatusText.ERROR, error: errors.array() });
  }

  const newUser = new usersData(req.body);

  await newUser.save();

  res.status(201).json({ status: httpStatusText.SUCCESS, data: newUser });
};

const updateUser = async (req, res) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res
      .status(400)
      .json({ error: httpStatusText.ERROR, data: errors.array() });
  }
  const data = await usersData.findByIdAndUpdate(req.params.userId, req.body, {
    returnDocument: "after",
  });

  res.status(200).json({ status: httpStatusText.SUCCESS, data: data });
};

module.exports = {
  getAllUsers,
  getUser,
  adduser,
  updateUser,
};
