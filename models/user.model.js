const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, reqired: true },
  age: { type: Number, required: true },
});

module.exports = mongoose.model("Users", userSchema);
