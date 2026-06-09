// ==========================================
// SERVER — api/server.js
// Node.js + Express backend
// ==========================================

const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const symptomsRouter = require('./routes/symptoms');
const doctorsRouter = require('./routes/doctors');

const app = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ──────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// ── Routes ──────────────────────────────────
app.use('/api/symptoms', symptomsRouter);
app.use('/api/doctors', doctorsRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'HealthBridge API', version: '1.0.0' });
});

// Serve frontend for all non-API routes (SPA fallback)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// ── Error handling ──────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error', message: err.message });
});

// ── Start ────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🩺 HealthBridge API running at http://localhost:${PORT}`);
  console.log(`📋 Health check: http://localhost:${PORT}/api/health\n`);
});

module.exports = app;
