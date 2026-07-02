const Result = require("../models/result");
const Student = require("../models/student");
const calculateGrade = require("../utils/calculateGrade");

// Add a subject/marks result for an existing student (looked up by rollNo)
exports.addResult = async (req, res) => {
  try {
    const { rollNo, subject, marks } = req.body;

    if (!rollNo || !subject || marks === undefined) {
      return res.status(400).json({ error: "rollNo, subject and marks are required" });
    }

    const student = await Student.findOne({ rollNo });
    if (!student) {
      return res.status(404).json({ error: `No student found with rollNo ${rollNo}` });
    }

    const grade = calculateGrade(marks);

    const result = new Result({
      student: student._id,
      subject,
      marks,
      grade,
    });

    await result.save();

    // Return the result together with the student's basic info, since the
    // frontend tables (StudentsDirectory/ManageDepartment/StaffReportsPage)
    // display name + rollNo alongside subject/marks/grade.
    res.status(201).json({
      _id: result._id,
      name: student.name,
      rollNo: student.rollNo,
      subject: result.subject,
      marks: result.marks,
      grade: result.grade,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all results, with student name/rollNo populated in
exports.getAllResults = async (req, res) => {
  try {
    const results = await Result.find().populate("student", "name rollNo").sort({ createdAt: -1 });

    const flattened = results.map((r) => ({
      _id: r._id,
      name: r.student?.name,
      rollNo: r.student?.rollNo,
      subject: r.subject,
      marks: r.marks,
      grade: r.grade,
    }));

    res.json(flattened);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all results for one student by rollNo
exports.getResultsByRollNo = async (req, res) => {
  try {
    const student = await Student.findOne({ rollNo: req.params.rollNo });
    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }

    const results = await Result.find({ student: student._id }).sort({ createdAt: -1 });
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
