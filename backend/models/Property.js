const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
  {
    title: String,
    type: String,
    price: Number,
    location: String,
    area: Number,
    bedrooms: Number,
    bathrooms: Number,
    description: String,
    imageUrl: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Property", propertySchema);