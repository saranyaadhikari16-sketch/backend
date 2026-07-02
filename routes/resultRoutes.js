const express = require("express");
const router = express.Router();

const {
  addResult,
  getAllResults,
  getResultsByRollNo,
} = require("../controllers/resultController");

router.post("/add", addResult);
router.get("/", getAllResults);
router.get("/:rollNo", getResultsByRollNo);

module.exports = router;
