const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      minlength: 3,
    },

    type: {
      type: String,
      required: [true, "Property type is required"],
      trim: true,
    },

    price: {
      type: Number,
      required: [true, "Price is required"],
      min: 1,
    },

    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
    },

    area: {
      type: Number,
      required: [true, "Area is required"],
      min: 1,
    },

    bedrooms: {
      type: Number,
      default: 0,
      min: 0,
    },

    bathrooms: {
      type: Number,
      default: 0,
      min: 0,
    },

    description: {
      type: String,
      maxlength: 500,
    },

    imageUrl: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Property", propertySchema);