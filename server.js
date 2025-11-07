import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./db.js";

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static("public"));

const PORT = process.env.PORT || 5000;

// Add Student
app.post("/api/students", (req, res) => {
  const { name, roll_no } = req.body;
  const sql = "INSERT INTO students (name, roll_no) VALUES (?, ?)";
  db.query(sql, [name, roll_no], (err, result) => {
    if (err) return res.status(500).json({ message: "❌ Error adding student", error: err.message });
    res.status(201).json({ message: "✅ Student added successfully!", insertId: result.insertId });
  });
});

// Mark Attendance
app.post("/api/attendance", (req, res) => {
  const { student_id, date, status } = req.body;
  const sql = "INSERT INTO attendance (student_id, date, status) VALUES (?, ?, ?)";
  db.query(sql, [student_id, date, status], (err, result) => {
    if (err) return res.status(500).json({ message: "❌ Error marking attendance", error: err.message });
    res.status(201).json({ message: "✅ Attendance marked!", insertId: result.insertId });
  });
});

// View Attendance by Roll Number
app.get("/api/attendance/:roll_no", (req, res) => {
  const { roll_no } = req.params;
  const sql = `
    SELECT s.name, a.date, a.status 
    FROM attendance a 
    JOIN students s ON a.student_id = s.id 
    WHERE s.roll_no = ? 
    ORDER BY a.date DESC
  `;
  db.query(sql, [roll_no], (err, results) => {
    if (err) return res.status(500).json({ message: "❌ Error fetching attendance", error: err.message });
    // always return array (possibly empty)
    res.json(Array.isArray(results) ? results : []);
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
