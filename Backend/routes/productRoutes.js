const express = require("express");
const {
  getProducts,
  getSingleProduct,   // 🔥 ADD THIS
  createProduct,
  updateProduct,
  deleteProduct,
  getProductCount,
  searchProducts,
} = require("../controllers/productController");

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");

const router = express.Router();

// ✅ Public Routes
router.get("/", getProducts);
router.get("/search", searchProducts);
router.get("/:id", getSingleProduct);   // 🔥 ADD THIS (IMPORTANT)

// ✅ Admin Only
router.post("/", protect, adminOnly, createProduct);
router.put("/:id", protect, adminOnly, updateProduct);
router.get("/count", protect, adminOnly, getProductCount);
router.delete("/:id", protect, adminOnly, deleteProduct);

module.exports = router;