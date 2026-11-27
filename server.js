const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const multer = require('multer');
const path = require('path');
const bcrypt = require('bcryptjs');
const app = express();
app.use(express.json());
app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));

const db = new sqlite3.Database('./hostel.db');
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, email TEXT UNIQUE, password TEXT, role TEXT)`);
  db.run(`CREATE TABLE IF NOT EXISTS complaints (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER, title TEXT, category TEXT, hostel TEXT, room TEXT, description TEXT, photo_url TEXT, status TEXT DEFAULT 'Pending', created_at DATETIME DEFAULT CURRENT_TIMESTAMP)`);
  const hash1 = bcrypt.hashSync('student123', 10);
  const hash2 = bcrypt.hashSync('admin123', 10);
  db.run(`INSERT OR IGNORE INTO users (id, name, email, password, role) VALUES (1, 'Test Student', 'student@test.com', ?, 'student')`, [hash1]);
  db.run(`INSERT OR IGNORE INTO users (id, name, email, password, role) VALUES (2, 'Admin', 'admin@test.com', ?, 'admin')`, [hash2]);
});

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  db.get(`SELECT * FROM users WHERE email=?`, [email], (err, user) => {
    if (!user) return res.status(401).json({ error: 'User not found' });
    if (!bcrypt.compareSync(password, user.password)) return res.status(401).json({ error: 'Wrong password' });
    res.json({ id: user.id, name: user.name, email: user.email, role: user.role });
  });
});

app.post('/api/complaints', upload.single('photo'), (req, res) => {
  const { user_id, title, category, hostel, room, description } = req.body;
  const photo_url = req.file ? '/uploads/' + req.file.filename : null;
  db.run(`INSERT INTO complaints (user_id, title, category, hostel, room, description, photo_url) VALUES (?,?,?,?,?,?,?)`, [user_id, title, category, hostel, room, description, photo_url], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Complaint submitted! ID: ' + this.lastID });
  });
});

app.get('/api/complaints', (req, res) => {
  db.all(`SELECT complaints.*, users.name as student_name FROM complaints LEFT JOIN users ON complaints.user_id = users.id ORDER BY complaints.id DESC`, [], (err, rows) => res.json(rows));
});

app.put('/api/complaints/:id', (req, res) => {
  db.run(`UPDATE complaints SET status=? WHERE id=?`, [req.body.status, req.params.id], () => res.json({ message: 'Updated' }));
});

app.get('/api/reminders', (req, res) => {
  db.all(`SELECT * FROM complaints WHERE status='Pending' AND created_at <= date('now','-2 days')`, [], (err, rows) => res.json(rows));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server running on ' + PORT));
