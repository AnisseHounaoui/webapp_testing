const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("<h1>Hello from Security Test WebApp</h1>");
});

app.get("/login", (req, res) => {
  res.send("<form><input placeholder='username'></form>");
});

// Expose on port 3000
app.listen(3000, () => {
  console.log("Webapp running on http://localhost:3000");
});
