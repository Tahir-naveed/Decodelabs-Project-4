require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.')); // Serve frontend files

// In-Memory Database
const users = [];
let userIdCounter = 1;

console.log('✅ In-Memory Database Initialized');

// Routes
app.get('/api/users', async (req, res) => {
  try {
    const sortedUsers = users.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json({ success: true, count: sortedUsers.length, data: sortedUsers });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.post('/api/users', async (req, res) => {
  try {
    const { name, email, role } = req.body;
    if (!name || !email) {
      return res.status(400).json({ success: false, message: "Name and Email are required" });
    }
    
    // Check for duplicate email
    if (users.some(u => u.email === email)) {
      return res.status(409).json({ success: false, message: "Email already exists" });
    }
    
    const user = {
      _id: userIdCounter++,
      name,
      email,
      role: role || 'Intern',
      createdAt: new Date()
    };
    
    users.push(user);
    res.status(201).json({ success: true, data: user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ success: true, message: "Full Stack Integration is Live!" });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});