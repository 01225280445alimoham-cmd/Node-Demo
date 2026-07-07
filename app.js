const express = require("express");
require("dotenv").config();
const cors = require("cors");
const mongoose = require("mongoose");
const httpStatusText = require("./utils/httpStatusText.js");

const usersRouter = require("./routes/users.routes");
const courseRouter = require("./routes/course.routes.js");

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/users", usersRouter);
app.use("/api/courses", courseRouter);

app.use((req, res) => {
  res.status(404).json({
    status: httpStatusText.ERROR,
    message: "Route not found",
  });
});

app.use((err, req, res, next) => {
  res.status(err.statusCode || 500).json({
    status: err.statusText || httpStatusText.ERROR,
    message: err.message || "Internal Server Error",
  });
});

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("Connected successfully");

    app.listen(process.env.PORT, () => {
      console.log(`I am listening on port ${process.env.PORT}`);
    });
  })
  .catch((err) => {
    console.error(err);
  });
