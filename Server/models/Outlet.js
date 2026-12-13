const mongoose = require("mongoose");

const outletSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Outlet name is required"],
      trim: true,
      maxlength: 100,
    },

    city: {
      type: String,
      required: [true, "City is required"],
      trim: true,
      maxlength: 100,
    },

    address: {
      type: String,
      required: [true, "Outlet address is required"],
      trim: true,
      maxlength: 300,
    },

    phone: {
      type: String,
      trim: true,
      validate: {
        validator: function (value) {
          return !value || /^\+?[0-9\s()-]{7,20}$/.test(value);
        },
        message: "Please enter a valid phone number",
      },
    },

    openingHours: {
      type: String,
      trim: true,
      default: "10:00 AM - 11:00 PM",
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      immutable: true,
    },
  },
  {
    timestamps: true,
  },
);

// Prevent duplicate outlet names within the same city.
// Comparison is case-insensitive.
outletSchema.index(
  { name: 1, city: 1 },
  {
    unique: true,
    collation: {
      locale: "en",
      strength: 2,
    },
  },
);

module.exports = mongoose.model("Outlet", outletSchema);
