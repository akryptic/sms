const express = require("express");
const cors = require("cors");

const students = require("./data");

const PORT = 3000;
const app = express();

app.use(
  cors({
    origin: ["http://localhost:5500", "http://127.0.0.1:5500"],
  }),
);
app.use(express.json());

// Handle default / route
app.get("/", (req, res) => {
  res.send("Please proceed to /api");
});

// Create student api router
const router = express.Router();

router.get("/", (req, res) => {
  res.status(200).json(students);
});

router.get("/active", (req, res) => {
  res.status(200).json(students.filter((s) => s.status == "Active"));
});

router.get("/inactive", (req, res) => {
  res.status(200).json(students.filter((s) => s.status == "Inactive"));
});

router.get("/count", (req, res) => {
  res.status(200).json({ total_count: students.length });
});

// Use student api router
app.use("/api/students", router);

app.listen(PORT, () => {
  console.log(
    `\tServer is running at port ${PORT}\n\t  URL: http://localhost:${PORT}`,
  );
});
