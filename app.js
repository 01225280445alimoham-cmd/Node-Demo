const express = require("express");

const app = express();

app.use(express.json());

const router = require("./routes/users.routes");

app.use("/", router);

app.listen(4000, () => {
  console.log("Iam listening to port 4000");
});
