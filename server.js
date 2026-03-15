const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.post("/mean", (req, res) => {
  const nums = req.body;

  if (!Array.isArray(nums)) {
    return res.status(400).send("Error: body must be a JSON array of numbers.");
  }
  if (nums.length === 0) {
    return res.status(400).send("Error: array must not be empty.");
  }
  for (let i = 0; i < nums.length; i++) {
    if (typeof nums[i] !== "number" || !Number.isFinite(nums[i])) {
      return res.status(400).send("Error: all elements must be numbers.");
    }
  }

  let sum = 0;
  for (let i = 0; i < nums.length; i++) {
    sum += nums[i];
  }
  const mean = sum / nums.length;

  res.send(String(parseFloat(mean.toFixed(3))));
});

app.post("/stddev", (req, res) => {
  const nums = req.body;

  if (!Array.isArray(nums)) {
    return res.status(400).send("Error: body must be a JSON array of numbers.");
  }
  if (nums.length === 0) {
    return res.status(400).send("Error: array must not be empty.");
  }
  for (let i = 0; i < nums.length; i++) {
    if (typeof nums[i] !== "number" || !Number.isFinite(nums[i])) {
      return res.status(400).send("Error: all elements must be numbers.");
    }
  }

  // get the mean first
  let sum = 0;
  for (let i = 0; i < nums.length; i++) {
    sum += nums[i];
  }
  const mean = sum / nums.length;

  // population standard deviation (divide by N, not N-1)
  let squaredDiffs = 0;
  for (let i = 0; i < nums.length; i++) {
    squaredDiffs += (nums[i] - mean) ** 2;
  }
  const stddev = Math.sqrt(squaredDiffs / nums.length);

  res.send(String(parseFloat(stddev.toFixed(3))));
});

// handle bad JSON
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).send("Error: invalid JSON.");
  }
  next(err);
});

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});