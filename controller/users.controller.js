const { users } = require("../data/userData");

const { validationResult } = require("express-validator");

const getAllUsers = (req, res) => {
  res.json(users);
};

const getUser = (req, res) => {
  const userId = Number(req.params.userId);

  if (isNaN(userId)) {
    return res.status(400).send("Bad request");
  }

  const user = users.find((u) => u.id === userId);

  if (user === null) {
    return res.status(404).send("Not Found");
  }

  res.json(user);
};

const adduser = (req, res) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json(errors.array()[0]);
  }

  const newUser = {
    id: users.length + 1,
    name: req.body.name,
    age: req.body.age,
  };
  users.push(newUser);

  res.status(201).json(newUser);
};

const updateUser = (req, res) => {
  const userId = Number(req.params.userId);

  if (isNaN(userId)) {
    return res.status(400).json({ error: "Bad Request" });
  }

  const index = users.findIndex((u) => u.id === userId);

  if (index === -1) {
    return res.status(404).json({ error: "User not found" });
  }

  users[index] = {
    ...users[index],
    ...req.body,
  };

  res.status(200).json(users[index]);
};

module.exports = {
  getAllUsers,
  getUser,
  adduser,
  updateUser,
};
