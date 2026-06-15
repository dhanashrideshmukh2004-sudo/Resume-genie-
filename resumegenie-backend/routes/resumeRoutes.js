const express = require("express");
const router = express.Router();
const Resume = require("../models/Resume");

// ➕ CREATE Resume
router.post("/", async (req, res) => {
  try {
    const resume = await Resume.create(req.body);
    res.status(201).json(resume);
  } catch (err) {
    console.log("POST ERROR:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// 📥 GET all resumes
router.get("/", async (req, res) => {
  try {
    const resumes = await Resume.find();
    res.json(resumes);
  } catch (err) {
    console.log("GET ERROR:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// ✏️ UPDATE Resume
router.put("/:id", async (req, res) => {
  try {
    const updated = await Resume.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    console.log("UPDATE ERROR:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// ❌ DELETE Resume
router.delete("/:id", async (req, res) => {
  try {
    await Resume.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    console.log("DELETE ERROR:", err.message);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;