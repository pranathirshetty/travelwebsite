const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// 1. Connect to the SQLite database
const db = new sqlite3.Database('./bookings.db', (err) => {
  if (err) {
    console.error(err.message);
  }
  console.log('Connected to the bookings database.');
});

// In server.js

const createTableSql = `
  CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_name TEXT NOT NULL,
    customer_email TEXT NOT NULL,
    booking_date TEXT NOT NULL,
    travelers INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );
`;

// 3. Run the CREATE TABLE command when the server starts
db.run(createTableSql, (err) => {
  if (err) {
    console.error("Error creating table:", err.message);
  } else {
    console.log("Table 'bookings' is ready.");
  }
});

// 👇 This is the block of code that you needed to update.
// 4. Create the POST API endpoint for new bookings
app.post('/api/bookings', (req, res) => {
  // Get only the data that the form is actually sending
  const { name, email, date, travelers } = req.body;

  // Updated SQL statement without the destination column
  const sql = `INSERT INTO bookings (customer_name, customer_email, booking_date, travelers) VALUES (?, ?, ?, ?)`;

  // Updated values array to match the new SQL
  const values = [name, email, date, travelers];

  db.run(sql, values, function(err) {
    if (err) {
      console.error(err.message);
      return res.status(500).json({ message: 'Failed to save booking.' });
    }
    console.log(`A new booking has been added with ID: ${this.lastID}`);
    res.status(201).json({ message: 'Booking successful!', bookingId: this.lastID });
  });
});


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});