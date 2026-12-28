const express = require("express");
const router = express.Router();
const { handleCourseRegistration, getPfinztalStatus } = require("../controllers/courseController");
const { confirmationRateLimit } = require("../middleware/rateLimiter");

router.get("/pfinztal/status", getPfinztalStatus);
router.post("/", confirmationRateLimit, handleCourseRegistration);

module.exports = router;
