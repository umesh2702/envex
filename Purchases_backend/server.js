const express = require("express");
const cors = require("cors"); 
const pool = require("./db");
const app = express();
const PORT = 5000;

app.use(cors({
  origin: ["http://localhost:3000", "http://localhost:3001"], // Add your frontend URLs
  credentials: true
}));



app.use(express.json());

app.get("/api/purchases", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM purchases ORDER BY id ASC"
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});