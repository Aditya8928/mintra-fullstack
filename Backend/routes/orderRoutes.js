const express = require("express");
const router = express.Router();

const { 
  getOrders, 
  createOrder, 
  getOrderCount   // ✅ import karo
} = require("../controllers/orderController");

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware"); // ✅ import karo

router.post("/", protect, createOrder);
router.get("/", protect, getOrders);

// ✅ Admin Only Route
router.get("/count", protect, adminOnly, getOrderCount);

module.exports = router;