const express = require("express");
const router = express.Router();

const {
  addStudent,
  getStudents,
  getStudentByRollNo,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");

router.post("/add", addStudent);
router.get("/", getStudents);
router.get("/:rollNo", getStudentByRollNo);
router.put("/:rollNo", updateStudent);
router.delete("/:rollNo", deleteStudent);

module.exports = router;
