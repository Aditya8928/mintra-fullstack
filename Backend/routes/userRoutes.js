const express = require("express");
const router = express.Router();

const { createUserByAdmin, getUserCount } = require("../controllers/userController");
const { protect, admin } = require("../middleware/authMiddleware");

router.post("/create", protect, admin, createUserByAdmin);
router.get("/count", protect, admin, getUserCount);

module.exports = router;