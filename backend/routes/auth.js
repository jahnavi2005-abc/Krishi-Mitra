const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// In-memory fallback when MongoDB is unavailable
const inMemoryUsers = [];

let User;
try {
  User = require('../models/User');
} catch (e) {
  User = null;
}

const isMongoAvailable = () => {
  try {
    const mongoose = require('mongoose');
    return mongoose.connection.readyState === 1;
  } catch { return false; }
};

const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET || 'agri_secret_key', { expiresIn: '30d' });
};

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, phone, email, password, language = 'en', location, farmDetails } = req.body;
    
    if (!name || !password) {
      return res.status(400).json({ error: 'Name and password are required' });
    }
    
    if (isMongoAvailable() && User) {
      const existing = await User.findOne({ $or: [{ email }, { phone }].filter(Boolean) });
      if (existing) return res.status(400).json({ error: 'User already exists' });
      
      const user = await User.create({ name, phone, email, password, language, location, farmDetails });
      const token = generateToken(user._id);
      return res.json({ token, user: { id: user._id, name: user.name, language: user.language } });
    }
    
    // In-memory fallback
    const id = Date.now().toString();
    const hashedPassword = await bcrypt.hash(password, 10);
    inMemoryUsers.push({ id, name, phone, email, password: hashedPassword, language });
    const token = generateToken(id);
    res.json({ token, user: { id, name, language } });
    
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, phone, password } = req.body;
    
    if (!password) return res.status(400).json({ error: 'Password is required' });
    
    if (isMongoAvailable() && User) {
      const user = await User.findOne({ $or: [{ email }, { phone }].filter(v => v) });
      if (!user || !(await user.comparePassword(password))) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }
      const token = generateToken(user._id);
      return res.json({ token, user: { id: user._id, name: user.name, language: user.language } });
    }
    
    // In-memory fallback
    const identifier = email || phone;
    const user = inMemoryUsers.find(u => u.email === identifier || u.phone === identifier);
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const token = generateToken(user.id);
    res.json({ token, user: { id: user.id, name: user.name, language: user.language } });
    
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/auth/guest
router.post('/guest', (req, res) => {
  const guestId = 'guest_' + Date.now();
  const token = generateToken(guestId);
  res.json({ token, user: { id: guestId, name: 'Guest Farmer', language: 'en', isGuest: true } });
});

module.exports = router;
