const express = require("express");
const router = express.Router();
const { handleContact } = require("../controllers/contactController");
const { contactRateLimit } = require("../middleware/rateLimiter");

router.post("/", contactRateLimit, handleContact);

module.exports = router;
