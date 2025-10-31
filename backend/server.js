// backend/server.js
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const db = require('./db');

const app = express();
const PORT = 5000;

app.use(cors());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Multer config for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});
const upload = multer({ storage });

// ✅ Fixed version: Get dropdown options dynamically from multiple tables
// ✅ Debug version for /api/options
app.get('/api/options', (req, res) => {
  const tables = [
    'salutations',
    'statuses',
    'partofsemester',
    'internship_roles',
    'internship_modes',
    'durations',
    'referralsources',
    'supportdocumentname',
  ];

  const results = {};
  let completed = 0;

  tables.forEach((table) => {
    db.query(`SHOW COLUMNS FROM ${table}`, (err, colRows) => {
      if (err) {
        console.error(`❌ Table '${table}' does not exist or is inaccessible.`);
        console.error(err);
        results[table] = [];
        completed++;
        if (completed === tables.length) res.json(results);
        return;
      }

      // Find which column exists
      const colNames = colRows.map((col) => col.Field);
      const column = colNames.includes('value')
        ? 'value'
        : colNames.includes('name')
        ? 'name'
        : colNames[1]; // fallback to second column if name/value not found

      console.log(`✅ Fetching from table '${table}' using column '${column}'`);

      db.query(`SELECT ${column} AS option FROM ${table}`, (err2, rows) => {
        if (err2) {
          console.error(`❌ Query failed for '${table}':`, err2.sqlMessage);
          results[table] = [];
        } else {
          results[table] = rows.map((r) => r.option);
        }

        completed++;
        if (completed === tables.length) res.json(results);
      });
    });
  });
});

// ✅ Get the latest submitted internship registration form
app.get('/api/latest-submission', (req, res) => {
  const sql = `SELECT * FROM internship_form ORDER BY id DESC LIMIT 1`;
  db.query(sql, (err, result) => {
    if (err) {
      console.error('❌ Error fetching latest submission:', err);
      return res.status(500).json({ message: 'Server error' });
    }
    if (result.length === 0) {
      return res.status(404).json({ message: 'No submission found' });
    }
    res.status(200).json(result[0]);
  });
});

// ✅ Handle form submission
app.post('/api/submit', upload.single('supportDoc'), (req, res) => {
  const {
    salutation, fullName, dob, mobile, whatsapp, email,
    status, collegeName, department, passingYear,
    partOfSemester, companyName, role,
    internshipRole, duration, startDate, endDate,
    referralsource, referralDetails, supportdocumentname
  } = req.body;

  const supportDocumentName = req.file ? req.file.filename : null;
  const formatDate = (d) => d ? new Date(d).toISOString().split('T')[0] : null;

  const query = `
    INSERT INTO internship_form (
      salutation, fullName, dob, mobile, whatsapp, email, status,
      collegeName, department, passingYear, partOfSemester,
      companyName, role, internshipRole, duration,
      startDate, endDate, referralsource, referralDetails, supportdocumentname
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    salutation, fullName, formatDate(dob), mobile, whatsapp, email,
    status, collegeName, department, passingYear || null, partOfSemester,
    companyName, role, internshipRole, duration,
    formatDate(startDate), formatDate(endDate),
    referralsource, referralDetails, supportdocumentname
  ];

  db.query(query, values, (err) => {
    if (err) {
      console.error('❌ Insert error:', err);
      return res.status(500).json({ error: 'Database insert failed' });
    }
    res.status(200).json({ message: 'Form submitted successfully' });
  });
});

app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
