const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    rollNo: { type: String, required: true, unique: true },
    department: { type: String, default: "" },
    course: { type: String, default: "" },
    year: { type: String, default: "" }, // e.g. "Year 1".."Year 4"
    email: { type: String, default: "" },
    phone: { type: String, default: "" },
    cgpa: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);
