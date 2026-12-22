const express = require("express");
const router = express.Router();

const productController = require("../controllers/productController");
const authenticateToken = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// Public routes
router.get("/", productController.getAllProducts);
router.get("/:id", productController.getProductById);

// Admin-only routes
router.post(
    "/",
    authenticateToken,
    authorizeRoles("admin"),
    productController.createProduct
);

router.put(
    "/:id",
    authenticateToken,
    authorizeRoles("admin"),
    productController.updateProduct
);

router.delete(
    "/:id",
    authenticateToken,
    authorizeRoles("admin"),
    productController.deleteProduct
);

module.exports = router;