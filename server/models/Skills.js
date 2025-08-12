const mongoose = require('mongoose');

const skillsSchema = new mongoose.Schema({
  backend: [{
    type: String,
    required: true
  }],
  frontend: [{
    type: String,
    required: true
  }],
  databases: [{
    type: String,
    required: true
  }],
  tools: [{
    type: String,
    required: true
  }],
  others: [{
    type: String,
    required: true
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Skills', skillsSchema);