const express = require("express");
const router = express.Router();
const Property = require("../models/Property");

// ========================
// CREATE PROPERTY (POST)
// ========================
router.post("/", async (req, res) => {
  try {
    console.log("BODY RECEIVED:", req.body); // 🔥 DEBUG LINE

    const property = await Property.create(req.body);

    res.status(201).json(property);
  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});

// ========================
// GET ALL PROPERTIES
// ========================
router.get("/", async (req, res) => {
  try {
    const properties = await Property.find();
    res.json(properties);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ========================
// GET SINGLE PROPERTY
// ========================
router.get("/:id", async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }

    res.json(property);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ========================
// UPDATE PROPERTY
// ========================
router.put("/:id", async (req, res) => {
  try {
    const updated = await Property.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Property not found" });
    }

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ========================
// DELETE PROPERTY
// ========================
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Property.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Property not found" });
    }

    res.json({ message: "Property deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
