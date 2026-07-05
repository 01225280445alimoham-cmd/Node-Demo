const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  CourseName: { type: String, required: true },
  price: { type: Number, required: true },
});

module.exports = mongoose.model("Courses", courseSchema);
