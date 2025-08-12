const mongoose = require('mongoose');

const experienceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  company: {
    type: String,
    required: true
  },

  achievements: [{
    type: String,
    required: true
  }],
  certificateLink: {
    type: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Experience', experienceSchema);