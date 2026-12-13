
const express = require("express");
const router = express.Router();

const {
  createOutlet,
  getOutlets,
  getAllOutlets,
  getOutlet,
  updateOutlet,
  updateOutletStatus,
} = require("../controllers/Outlet");

const {
  auth,
  isAdmin,
} = require("../middlewares/auth");

// =================================
// PUBLIC ROUTES
// =================================

// Customers can see active outlets
router.get("/", getOutlets);

// Customers can view one active outlet
router.get("/:id", getOutlet);


// =================================
// ADMIN ROUTES
// =================================

// Create new outlet
router.post("/", auth, isAdmin, createOutlet);

// Admin can see all outlets, including inactive ones
router.get("/admin/all", auth, isAdmin, getAllOutlets);

// Update outlet details
router.put("/:id", auth, isAdmin, updateOutlet);

// Activate / deactivate outlet
router.patch("/:id/status", auth, isAdmin, updateOutletStatus);

module.exports = router;
