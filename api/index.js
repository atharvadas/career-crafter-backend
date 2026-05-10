require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');

const userRoutes = require('./routes/userRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Serve static files from public directory
app.use(express.static(path.join(__dirname, '../public')));

// API routes
app.use('/api', userRoutes);
app.use('/api/auth', authRoutes);

// Serve index.html for all non-API routes (SPA routing)
app.use((req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// For Vercel serverless functions
module.exports = app;
