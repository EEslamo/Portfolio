const express = require('express');
const cors = require('cors');
const path = require('path');
const { initDatabase } = require('./database');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/portfolio', require('./routes/portfolio'));

// Initialize MongoDB Database
initDatabase().then(() => {
  console.log('MongoDB database initialized');
}).catch(err => {
  console.error('Failed to initialize database:', err);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;