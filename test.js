// vulnerable_app.js
const express = require("express");
const { exec } = require("child_process");
const mysql = require("mysql");

const app = express();
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "password",
  database: "testdb"
});

// ------------------------------
// Vulnerabilidad 1: SQL Injection
// ------------------------------
app.get("/user", (req, res) => {
  const username = req.query.username;

  // ❌ Vulnerable: concatenación directa en la query
  const query = "SELECT * FROM users WHERE username = '" + username + "'";

  db.query(query, (err, results) => {
    if (err) {
      return res.status(500).send(err);
    }
    res.json(results);
  });
});

// ------------------------------
// Vulnerabilidad 2: Command Injection
// ------------------------------
app.get("/ping", (req, res) => {
  const ip = req.query.ip;

  // ❌ Vulnerable: input del usuario en comando del sistema
  exec("ping -c 1 " + ip, (error, stdout, stderr) => {
    if (error) {
      return res.status(500).send(error.message);
    }
    res.send(stdout);
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
