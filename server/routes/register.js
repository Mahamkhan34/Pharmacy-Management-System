const express = require('express');
const morgan = require('morgan');
var db = require('../db');

const router = express.Router();

router.use(morgan("tiny"));

/* =========================
   SIGNUP ROUTE
========================= */
router.post("/create", (req, res) => {

  const fname = req.body.fname;
  const lname = req.body.lname;
  const age = req.body.age;
  const pincode = req.body.pincode;
  const email = req.body.email;
  const username = req.body.username;
  const password = req.body.password;

  console.log("📩 Signup request received:", req.body);

  // Basic validation (VERY IMPORTANT)
  if (!username || !password || !email) {
    return res.status(400).send("Missing required fields");
  }

  const sql = `
        INSERT INTO customer 
        (fname, lname, age, pincode, email, username, password)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

  db.query(
    sql,
    [fname, lname, age, pincode, email, username, password],
    (err, result) => {

      if (err) {
        console.log("❌ DB Error:", err);
        return res.status(500).send("Database error");
      }

      console.log("✅ User inserted successfully");
      res.status(200).send("User registered successfully");
    }
  );
});


/* =========================
   ADMIN SEARCH (your existing code)
========================= */
router.post("/adminsearch", (req, res) => {

  const username = req.body.username;

  if (!username) {
    return res.status(400).send("Wrong ID");
  }

  const sql_query = "SELECT * FROM customer WHERE username=?";

  db.query(sql_query, [username], (err, result) => {

    if (err) {
      console.log(err);
      return res.status(400).send("Encountered error.");
    }

    if (result.length == 0) {
      return res.status(404).send("Not Found");
    }

    res.send(result);
  });
});


module.exports = router;