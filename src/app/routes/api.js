const express = require("express");

const router = express.Router();


// Define your API routes here
// authentication routes

router.post("/login", (req, res) => {
  // Handle login logic
  res.send("Login route");
});

module.exports = router;

