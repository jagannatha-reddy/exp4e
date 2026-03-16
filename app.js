const express = require('express');
const mysql = require('mysql2');

const app = express();
app.use(express.json());

// MySQL connection configuration
const db = mysql.createConnection({
  host: 'localhost',       // MySQL host
  user: 'root',            // MySQL username
  password: 'Mysqlroot1',  // MySQL password (change this)
  database: 'testdatabase' // Database name
});

// Connect to MySQL
db.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err.stack);
    return;
  }
  console.log('Connected to MySQL database.');
});

// Test route
app.get('/', (req, res) => {
  res.send('API is running and connected to MySQL database!');
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
