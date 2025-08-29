const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.static("public")); // Your HTML/CSS lives in /public
app.use(express.json()); // for JSON POST data

// Handle enrollment POST
app.post("/enroll", (req, res) => {
  const data = req.body;

  const filePath = path.join(__dirname, "enrollments.json");
  let enrollments = [];

  if (fs.existsSync(filePath)) {
    const existing = fs.readFileSync(filePath, "utf8");
    if (existing) enrollments = JSON.parse(existing);
  }

  enrollments.push(data);

  fs.writeFileSync(filePath, JSON.stringify(enrollments, null, 2));

  res.json({ status: "success" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
