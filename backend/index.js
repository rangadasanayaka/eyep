import express from "express";
const app = express();

app.get("/", (req, res) => {
  res.json({ message: "Node.js API is running ✅" });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
