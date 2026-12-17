const express = require("express");
const cors = require("cors");
const app = express();
require("dotenv").config();
const pool = require("./db/db.js");

// middleware
app.use(cors());
app.use(express.json());

app.use("/", require("./routes"));

app.use(require("./middlewares/error.middleware.js"));

app.listen(process.env.PORT, () => {
  console.log(`Listening on PORT: ${process.env.PORT}`);
})
