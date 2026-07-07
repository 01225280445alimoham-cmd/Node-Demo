const courseData = require("../models/course.model.js");
const httpStatusText = require("../utils/httpStatusText.js");
const asyncWrapper = require("../middleware/asyncWrapper.js");
const errorHandler = require("../utils/appError.js");

const getAllCourses = asyncWrapper(async (req, res) => {
  const query = req.query;
  const limit = parseInt(query.limit) || 10;
  const page = parseInt(query.page) || 1;
  const skip = (page - 1) * limit;

  const courses = await courseData
    .find({}, { __v: false })
    .limit(limit)
    .skip(skip);
  res.status(200).json({ status: httpStatusText.SUCCESS, data: courses });
});

const getCourse = asyncWrapper(async (req, res, next) => {
  const course = await courseData.findById(req.params.courseId);

  if (course === null) {
    const error = errorHandler.createError(
      "Course not found",
      404,
      httpStatusText.FAIL,
    );
    return next(error);
  }

  res.status(200).json({ status: httpStatusText.SUCCESS, data: course });
});

const addCourse = asyncWrapper(async (req, res, next) => {
  const newCourse = new courseData(req.body);

  await newCourse.save();

  res.status(201).json({ status: httpStatusText.SUCCESS, data: newCourse });
});

const updateCourse = asyncWrapper(async (req, res, next) => {
  const data = await courseData.findByIdAndUpdate(
    req.params.courseId,
    req.body,
    {
      returnDocument: "after",
    },
  );

  res.status(200).json({ status: httpStatusText.SUCCESS, data: data });
});

const deleteCourse = asyncWrapper(async (req, res, next) => {
  const data = await courseData.findByIdAndDelete(req.params.courseId);

  if (data === null) {
    const error = errorHandler.createError(
      "Course not found",
      404,
      httpStatusText.FAIL,
    );
    return next(error);
  }
  res.status(200).json({ status: httpStatusText.SUCCESS, data: data });
});

module.exports = {
  getAllCourses,
  getCourse,
  addCourse,
  updateCourse,
  deleteCourse,
};
