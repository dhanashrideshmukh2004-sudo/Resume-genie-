const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  title: String,

  personalInfo: Object,
  education: [Object],
  experience: [Object],
  skills: [String],
  projects: [Object],
  summary: String,
}, { timestamps: true });

module.exports = mongoose.model("Resume", resumeSchema);