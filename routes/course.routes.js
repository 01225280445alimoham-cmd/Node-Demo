const express = require("express");

const router = express.Router();

const courseController = require("../controller/course.controller");

const verifyToken = require("../middleware/verifyToken.js");

router.get("/", verifyToken, courseController.getAllCourses);
router.get("/:courseId", verifyToken, courseController.getCourse);
router.post("/", verifyToken, courseController.addCourse);
router.patch("/:courseId", verifyToken, courseController.updateCourse);
router.delete("/:courseId", verifyToken, courseController.deleteCourse);
module.exports = router;
