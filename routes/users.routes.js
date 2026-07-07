const express = require("express");

const router = express.Router();

const { body } = require("express-validator");

const userController = require("../controller/users.controller");

const verifyToken = require("../middleware/verifyToken.js");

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

router.get("/", verifyToken, userController.getAllUsers);

router.get("/:userId", verifyToken, userController.getUser);

router.post("/", verifyToken, valdition, userController.adduser);

router.patch("/:userId", verifyToken, userController.updateUser);

router.delete("/:userId", verifyToken, userController.deleteUser);

router.post("/login", userController.loginUser);

module.exports = router;
