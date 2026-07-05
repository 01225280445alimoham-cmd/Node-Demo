const express = require("express");

const router = express.Router();

const { body } = require("express-validator");

const userController = require("../controller/users.controller");

const valdition = [
  body("name")
    .notEmpty()
    .withMessage("Name is required")
    .isLength(5)
    .withMessage("Name must be at least 2 char"),
  body("age")
    .notEmpty()
    .withMessage("age is required")
    .isInt()
    .withMessage("age must be number"),
];

router.get("/api/users", userController.getAllUsers);

router.get("/api/users/:userId", userController.getUser);

router.post("/api/users", valdition, userController.adduser);

router.patch("/api/users/:userId", userController.updateUser);

router.delete("/api/users/:userId", userController.deleteUser);

module.exports = router;
