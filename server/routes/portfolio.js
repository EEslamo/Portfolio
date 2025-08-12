const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Objective = require('../models/Objective');
const Experience = require('../models/Experience');
const Project = require('../models/Project');
const Skills = require('../models/Skills');


const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, {
        recursive: true
      });
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  },
  limits: {
    fileSize: 5 * 1024 * 1024
  } // 5MB limit
});

// Get objective
router.get('/objective', async (req, res) => {
  try {
    const objective = await Objective.findOne()
      .sort({
        createdAt: -1
      })
      .select('content name title email phone linkedin github createdAt updatedAt');

    if (!objective) {
      return res.json({
        content: '',
        name: '',
        title: '',
        email: '',
        phone: '',
        linkedin: '',
        github: ''
      });
    }

    res.json(objective);
  } catch (error) {
    res.status(500).json({
      message: 'Error fetching objective',
      error: error.message
    });
  }
});

// Get objective by ID
router.get('/objective/:id', async (req, res) => {
  try {
    const objective = await Objective.findById(req.params.id);
    if (!objective) {
      return res.status(404).json({
        message: 'Objective not found'
      });
    }
    res.json(objective);
  } catch (error) {
    res.status(500).json({
      message: 'Error fetching objective',
      error: error.message
    });
  }
});

// Create objective
router.post('/objective', async (req, res) => {
  try {
    const {
      content,
      name,
      title,
      email,
      phone,
      linkedin,
      github
    } = req.body;

    // Validate required fields
    if (!content || !name || !title || !email || !phone || !linkedin || !github) {
      return res.status(400).json({
        message: 'Missing required fields',
        error: 'Content, name, title, email, phone, linkedin, and github are required'
      });
    }

    const objective = new Objective({
      content,
      name,
      title,
      email,
      phone,
      linkedin,
      github
    });
    await objective.save();
    res.status(201).json({
      id: objective._id,
      message: 'Objective created successfully',
      objective
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error creating objective',
      error: error.message
    });
  }
});

// Update objective
router.put('/objective/:id', async (req, res) => {
  try {
    const {
      content,
      name,
      title,
      email,
      phone,
      linkedin,
      github
    } = req.body;

    // Validate required fields
    if (!content || !name || !title || !email || !phone || !linkedin || !github) {
      return res.status(400).json({
        message: 'Missing required fields',
        error: 'Content, name, title, email, phone, linkedin, and github are required'
      });
    }

    const objective = await Objective.findByIdAndUpdate(
      req.params.id, {
        content,
        name,
        title,
        email,
        phone,
        linkedin,
        github
      }, {
        new: true
      }
    );

    if (!objective) {
      return res.status(404).json({
        message: 'Objective not found'
      });
    }

    res.json({
      message: 'Objective updated successfully',
      objective
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error updating objective',
      error: error.message
    });
  }
});

// Delete objective
router.delete('/objective/:id', async (req, res) => {
  try {
    const objective = await Objective.findByIdAndDelete(req.params.id);
    if (!objective) {
      return res.status(404).json({
        message: 'Objective not found'
      });
    }
    res.json({
      message: 'Objective deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error deleting objective',
      error: error.message
    });
  }
});

// Get all experiences
router.get('/experiences', async (req, res) => {
  try {
    const experiences = await Experience.find().sort({
      createdAt: -1
    });
    res.json(experiences);
  } catch (error) {
    res.status(500).json({
      message: 'Error fetching experiences',
      error: error.message
    });
  }
});

// Create experience
router.post('/experiences', async (req, res) => {
  try {
    const {
      name,
      company,
      achievements,
      certificateLink
    } = req.body;

    // Debug: Log the received data
    console.log('Received experience data:', req.body);

    // Validate required fields
    if (!name || !company) {
      console.log('Missing required fields:', {
        name,
        company
      });
      return res.status(400).json({
        message: 'Missing required fields',
        error: 'Name and company are required'
      });
    }

    const experience = new Experience({
      name,
      company,
      achievements: achievements || [],
      certificateLink
    });

    await experience.save();
    res.json({
      id: experience._id,
      message: 'Experience created successfully'
    });
  } catch (error) {
    console.error('Error creating experience:', error);
    res.status(500).json({
      message: 'Error creating experience',
      error: error.message
    });
  }
});

// Update experience
router.put('/experiences/:id', async (req, res) => {
  try {
    const {
      name,
      company,
      achievements,
      certificateLink
    } = req.body;

    // Validate required fields
    if (!name || !company) {
      return res.status(400).json({
        message: 'Missing required fields',
        error: 'Name and company are required'
      });
    }

    const experience = await Experience.findByIdAndUpdate(
      req.params.id, {
        name,
        company,
        achievements: achievements || [],
        certificateLink
      }, {
        new: true
      }
    );

    if (!experience) {
      return res.status(404).json({
        message: 'Experience not found'
      });
    }

    res.json({
      message: 'Experience updated successfully'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error updating experience',
      error: error.message
    });
  }
});

// Delete experience
router.delete('/experiences/:id', async (req, res) => {
  try {
    const experience = await Experience.findByIdAndDelete(req.params.id);
    if (!experience) {
      return res.status(404).json({
        message: 'Experience not found'
      });
    }
    res.json({
      message: 'Experience deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error deleting experience',
      error: error.message
    });
  }
});

// Get all projects
router.get('/projects', async (req, res) => {
  try {
    const projects = await Project.find().sort({
      createdAt: -1
    });
    res.json(projects);
  } catch (error) {
    res.status(500).json({
      message: 'Error fetching projects',
      error: error.message
    });
  }
});

// Create project
router.post('/projects', upload.array('images', 5), async (req, res) => {
  try {
    const {
      name,
      achievements,
      technologies,
      githubRepo,
      liveDemo
    } = req.body;
    const images = req.files ? req.files.map(file => file.filename) : [];

    const project = new Project({
      name,
      achievements: Array.isArray(achievements) ? achievements : [achievements],
      technologies: Array.isArray(technologies) ? technologies : [technologies],
      images,
      githubRepo,
      liveDemo
    });

    await project.save();
    res.json({
      id: project._id,
      message: 'Project created successfully'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error creating project',
      error: error.message
    });
  }
});

// Update project
router.put('/projects/:id', upload.array('images', 5), async (req, res) => {
  try {
    const {
      name,
      achievements,
      technologies,
      githubRepo,
      liveDemo
    } = req.body;
    const updateData = {
      name,
      achievements: Array.isArray(achievements) ? achievements : [achievements],
      technologies: Array.isArray(technologies) ? technologies : [technologies],
      githubRepo,
      liveDemo
    };

    if (req.files && req.files.length > 0) {
      updateData.images = req.files.map(file => file.filename);
    }

    const project = await Project.findByIdAndUpdate(req.params.id, updateData, {
      new: true
    });
    if (!project) {
      return res.status(404).json({
        message: 'Project not found'
      });
    }

    res.json({
      message: 'Project updated successfully'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error updating project',
      error: error.message
    });
  }
});

// Delete project
router.delete('/projects/:id', async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) {
      return res.status(404).json({
        message: 'Project not found'
      });
    }
    res.json({
      message: 'Project deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error deleting project',
      error: error.message
    });
  }
});

// Get all skills
router.get('/skills', async (req, res) => {
  try {
    const skills = await Skills.find();
    res.json(skills);
  } catch (error) {
    res.status(500).json({
      message: 'Error fetching skills',
      error: error.message
    });
  }
});

// Get skills by ID
router.get('/skills', async (req, res) => {
  try {
    const skills = await Skills.findOne().sort({
      createdAt: -1
    });
    res.json(skills || {
      backend: [],
      frontend: [],
      databases: [],
      tools: [],
      others: []
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error fetching skills',
      error: error.message
    });
  }
});

// Create skills
router.post('/skills', async (req, res) => {
  try {
    const {
      backend,
      frontend,
      databases,
      tools,
      others
    } = req.body;

    const skills = new Skills({
      backend: backend || [],
      frontend: frontend || [],
      databases: databases || [],
      tools: tools || [],
      others: others || []
    });

    await skills.save();
    res.status(201).json(skills); 
  } catch (error) {
    res.status(500).json({
      message: 'Error creating skills',
      error: error.message
    });
  }
});
// Update skills
router.put('/skills/:id', async (req, res) => {
  try {
    const {
      backend,
      frontend,
      databases,
      tools,
      others
    } = req.body;

    const skills = await Skills.findByIdAndUpdate(
      req.params.id, {
        backend,
        frontend,
        databases,
        tools,
        others
      }, {
        new: true
      }
    );

    if (!skills) {
      return res.status(404).json({
        message: 'Skills not found'
      });
    }

    res.json(skills); 
  } catch (error) {
    res.status(500).json({
      message: 'Error updating skills',
      error: error.message
    });
  }
});

// Delete skills
router.delete('/skills/:id', async (req, res) => {
  try {
    const skills = await Skills.findByIdAndDelete(req.params.id);
    if (!skills) {
      return res.status(404).json({
        message: 'Skills not found'
      });
    }
    res.json({
      message: 'Skills deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error deleting skills',
      error: error.message
    });
  }
});

module.exports = router;