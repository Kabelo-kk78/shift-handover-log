const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
app.use(cors());
app.use(express.json());

// PostgreSQL connection
const pool = new Pool({
  user: "postgres",       // replace with your DB user
  host: "localhost",
  database: "handoverdb", // create this database in PostgreSQL
  password: "yourpassword",
  port: 5432,
});

// API routes
app.get("/handovers", async (req, res) => {
  const result = await pool.query("SELECT * FROM handovers ORDER BY date DESC");
  res.json(result.rows);
});

app.post("/handovers", async (req, res) => {
  const {
    date,
    shiftType,
    outgoingSupervisor,
    incomingSupervisor,
    oreProduced,
    wasteMoved,
    oreGrade,
    fuelConsumed,
    equipment,
    equipmentNotes,
    incidents,
    criticalNotes,
    confirmed,
  } = req.body;

  const result = await pool.query(
    `INSERT INTO handovers 
     (date, shiftType, outgoingSupervisor, incomingSupervisor, oreProduced, wasteMoved, oreGrade, fuelConsumed, equipment, equipmentNotes, incidents, criticalNotes, confirmed) 
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13) RETURNING *`,
    [
      date,
      shiftType,
      outgoingSupervisor,
      incomingSupervisor,
      oreProduced,
      wasteMoved,
      oreGrade,
      fuelConsumed,
      equipment,
      equipmentNotes,
      incidents,
      criticalNotes,
      confirmed,
    ]
  );

  res.json(result.rows[0]);
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
