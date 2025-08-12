const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  achievements: [{
    type: String,
    required: true
  }],
  technologies: [{
    type: String,
    required: true
  }],
  images: [{
    type: String
  }],
  githubRepo: {
    type: String,
    required: true
  },
  liveDemo: {
    type: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Project', projectSchema);