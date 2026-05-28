const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

app.get("/numbers", (req, res) => {
  const arr1 = [1, 2, 3, 5, 8];
  const arr2 = [2, 3, 7, 9, 11];
  const arr3 = [5, 13, 15, 21];

  const merged = [...arr1, ...arr2, ...arr3];

  const unique = [...new Set(merged)];

  const sorted = unique.sort((a, b) => a - b);

  res.json({
    numbers: sorted,
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});