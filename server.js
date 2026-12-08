const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

const connectDB = require('./config/db');
const scenarioRoutes = require('./routes/scenarioRoutes');
const situationRoutes = require('./routes/situationRoutes');
const sessionRoutes = require('./routes/sessionRoutes');
const authRoutes = require('./routes/authRoutes');

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/scenarios', scenarioRoutes);
app.use('/api/situations', situationRoutes);
app.use('/api/sessions', sessionRoutes);

// Serve the frontend (plain HTML/CSS/JS) so the whole app runs from one server
const frontendPath = path.join(__dirname, '..', 'frontend');
app.use(express.static(frontendPath));

app.get('/api', (req, res) => {
  res.send('WhatNext: Ripple API is running');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Frontend: http://localhost:${PORT}/`);
  console.log(`Admin:    http://localhost:${PORT}/admin/login.html`);
});
