const express = require("express");

const app = express();

app.use(express.json());

const mongoose = require("mongoose");

const url =
  "mongodb+srv://AliMohammed:12345678910@cluster0.0hj7tyv.mongodb.net/MyDB?appName=Cluster0";

mongoose.connect(url).then(console.log("connected succesed"));

const router = require("./routes/users.routes");

app.use("/", router);

app.listen(4000, () => {
  console.log("Iam listening to port 4000");
});
