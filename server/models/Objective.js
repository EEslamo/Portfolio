const mongoose = require('mongoose');

const objectiveSchema = new mongoose.Schema({
  content: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  linkedin: {
    type: String,
    required: true
  },
  github: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Objective', objectiveSchema);