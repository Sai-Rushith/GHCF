const mongoose = require("mongoose");
const Outlet = require("../models/Outlet");

// Helper: validate MongoDB ID
const isValidId = (id) => mongoose.isValidObjectId(id);

// Helper: standard error handling
const handleError = (res, error) => {
  console.error("Outlet error:", error);

  if (error.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "An outlet with this name already exists in this city.",
    });
  }

  if (error.name === "ValidationError" || error.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }

  return res.status(500).json({
    success: false,
    message: "Something went wrong while processing the outlet.",
  });
};

// Helper: duplicate checking
const findDuplicateOutlet = async (name, city, excludeId = null) => {
  const query = {
    name: name.trim(),
    city: city.trim(),
  };

  if (excludeId) {
    query._id = { $ne: excludeId };
  }

  return Outlet.findOne(query).collation({
    locale: "en",
    strength: 2,
  });
};

// =======================================
// CREATE OUTLET - ADMIN ONLY
// POST /api/outlets
// =======================================

exports.createOutlet = async (req, res) => {
  try {
    const { name, city, address, phone, openingHours, isActive } = req.body;

    // Required field validation
    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof city !== "string" ||
      !city.trim() ||
      typeof address !== "string" ||
      !address.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Name, city and address are required.",
      });
    }

    if (isActive !== undefined && typeof isActive !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "isActive must be a boolean.",
      });
    }

    // Check duplicate outlet
    const existingOutlet = await findDuplicateOutlet(name, city);

    if (existingOutlet) {
      return res.status(409).json({
        success: false,
        message: "This outlet already exists in this city.",
      });
    }

    if (
  phone !== undefined &&
  phone !== null &&
  typeof phone !== "string"
) {
  return res.status(400).json({
    success: false,
    message: "Phone must be a string.",
  });
}

if (
  openingHours !== undefined &&
  typeof openingHours !== "string"
) {
  return res.status(400).json({
    success: false,
    message: "Opening hours must be a string.",
  });
}
    // Create outlet using only allowed fields
    const outlet = await Outlet.create({
      name: name.trim(),
      city: city.trim(),
      address: address.trim(),
      phone: phone?.trim() || undefined,
      openingHours: openingHours?.trim() || "10:00 AM - 11:00 PM",
      isActive: isActive ?? true,
      createdBy: req.user.id,
    });

    return res.status(201).json({
      success: true,
      message: "Outlet created successfully.",
      data: outlet,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

// =======================================
// GET ACTIVE OUTLETS - PUBLIC
// GET /api/outlets
// =======================================

exports.getOutlets = async (req, res) => {
  try {
    const outlets = await Outlet.find({
      isActive: true,
    })
      .select("name city address phone openingHours isActive")
      .sort({ city: 1, name: 1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: outlets.length,
      data: outlets,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

// =======================================
// GET ALL OUTLETS - ADMIN ONLY
// GET /api/outlets/admin/all
// =======================================

exports.getAllOutlets = async (req, res) => {
  try {
    const outlets = await Outlet.find()
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: outlets.length,
      data: outlets,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

// =======================================
// GET SINGLE ACTIVE OUTLET - PUBLIC
// GET /api/outlets/:id
// =======================================

exports.getOutlet = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid outlet ID.",
      });
    }

    const outlet = await Outlet.findOne({
      _id: id,
      isActive: true,
    });

    if (!outlet) {
      return res.status(404).json({
        success: false,
        message: "Outlet not found or currently unavailable.",
      });
    }

    return res.status(200).json({
      success: true,
      data: outlet,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

// =======================================
// UPDATE OUTLET - ADMIN ONLY
// PUT /api/outlets/:id
// =======================================

exports.updateOutlet = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid outlet ID.",
      });
    }

    const outlet = await Outlet.findById(id);

    if (!outlet) {
      return res.status(404).json({
        success: false,
        message: "Outlet not found.",
      });
    }

    // Only these fields can be updated
    const allowedFields = ["name", "city", "address", "phone", "openingHours"];

    const updates = {};

    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    }

    if (Object.prototype.hasOwnProperty.call(req.body, "isActive")) {
      if (typeof req.body.isActive !== "boolean") {
        return res.status(400).json({
          success: false,
          message: "isActive must be a boolean.",
        });
      }

      updates.isActive = req.body.isActive;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided for update.",
      });
    }

    // Validate provided string fields
    for (const field of ["name", "city", "address", "phone", "openingHours"]) {
      if (Object.prototype.hasOwnProperty.call(updates, field)) {
        if (typeof updates[field] !== "string") {
          return res.status(400).json({
            success: false,
            message: `${field} must be a string.`,
          });
        }

        updates[field] = updates[field].trim();
      }
    }

    if (
      ("name" in updates && !updates.name) ||
      ("city" in updates && !updates.city) ||
      ("address" in updates && !updates.address)
    ) {
      return res.status(400).json({
        success: false,
        message: "Name, city and address cannot be empty.",
      });
    }

    // Check duplicate if name or city changes
    const nextName = updates.name ?? outlet.name;
    const nextCity = updates.city ?? outlet.city;

    if ("name" in updates || "city" in updates) {
      const existingOutlet = await findDuplicateOutlet(nextName, nextCity, id);

      if (existingOutlet) {
        return res.status(409).json({
          success: false,
          message: "Another outlet with this name already exists in this city.",
        });
      }
    }

    Object.assign(outlet, updates);

    await outlet.save();

    return res.status(200).json({
      success: true,
      message: "Outlet updated successfully.",
      data: outlet,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

// =======================================
// ACTIVATE / DEACTIVATE OUTLET
// PATCH /api/outlets/:id/status
// ADMIN ONLY
// =======================================

exports.updateOutletStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid outlet ID.",
      });
    }

    if (typeof isActive !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "isActive must be true or false.",
      });
    }

    const outlet = await Outlet.findByIdAndUpdate(
      id,
      { $set: { isActive } },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!outlet) {
      return res.status(404).json({
        success: false,
        message: "Outlet not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: isActive
        ? "Outlet activated successfully."
        : "Outlet deactivated successfully.",
      data: outlet,
    });
  } catch (error) {
    return handleError(res, error);
  }
};
