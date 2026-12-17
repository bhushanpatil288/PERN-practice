const express = require("express");
const router = express.Router();

router.use("/todos", require("./todoRoutes.js"));

module.exports = router;
