// const bcrypt = require('bcryptjs');
// const { dbOperations } = require('./database');

// async function seedDatabase() {
//   try {
//     console.log('Starting database seeding...');

//     // Check if admin user exists
//     const existingUser = await dbOperations.get('SELECT * FROM users WHERE email = ?', ['eslamyasser535@gmail.com']);
    
//     if (!existingUser) {
//       // Create admin user
//       const hashedPassword = await bcrypt.hash('admin123', 10);
//       await dbOperations.run('INSERT INTO users (email, password) VALUES (?, ?)', ['eslamyasser535@gmail.com', hashedPassword]);
//       console.log('Admin user created');
//     }

//     // Seed objective
//     const existingObjective = await dbOperations.get('SELECT * FROM objectives LIMIT 1');
//     if (!existingObjective) {
//       await dbOperations.run('INSERT INTO objectives (content) VALUES (?)', [
//         'Passionate Backend Engineer with expertise in building scalable web applications and RESTful APIs. Experienced in PHP, Laravel, and modern web technologies with a strong foundation in database design and system architecture. Committed to writing clean, efficient code and delivering high-quality solutions that meet business requirements.'
//       ]);
//       console.log('Objective seeded');
//     }

//     // Seed experience
//     const existingExperience = await dbOperations.get('SELECT * FROM experiences LIMIT 1');
//     if (!existingExperience) {
//       await dbOperations.run(
//         'INSERT INTO experiences (name, company, start_date, end_date, achievements, certificate_link) VALUES (?, ?, ?, ?, ?, ?)',
//         [
//           'Digital Egypt Pioneers Program (DEPI)',
//           'Ministry of Communications and Information Technology',
//           'April 2024',
//           'October 2024',
//           'Mastered PHP and Laravel framework, building scalable web applications with MVC architecture, RESTful APIs, and database integration (MySQL). Project Simulation: Collaborated in cross-functional teams to deliver a capstone project, applying full-stack development principles and iterative feedback. Soft Skills Enhancement: Trained by eYouth in effective communication, teamwork, and client requirements analysis to bridge technical and business needs.',
//           'https://drive.google.com/file/d/1rfKpv8Qv-r1cFCRJvOZUAogJ2wu-PPXY/view?usp=drive_link'
//         ]
//       );
//       console.log('Experience seeded');
//     }

//     // Seed project
//     const existingProject = await dbOperations.get('SELECT * FROM projects LIMIT 1');
//     if (!existingProject) {
//       await dbOperations.run(
//         'INSERT INTO projects (name, achievement, techs, images, github_repo) VALUES (?, ?, ?, ?, ?)',
//         [
//           'Fitness App',
//           'Developed a booking system with CRUD ops for admins/trainers, reducing manual work by 40%. Features: Plan customization, class scheduling, real-time messaging.',
//           'HTML5, CSS3, Bootstrap, Laravel, MySQL',
//           '',
//           'https://github.com/EEslamo/fitlife_project'
//         ]
//       );
//       console.log('Project seeded');
//     }

//     // Seed skills
//     const existingSkills = await dbOperations.get('SELECT * FROM skills LIMIT 1');
//     if (!existingSkills) {
//       const skillsData = [
//         { category: 'Backend', skills: 'PHP, Laravel, Express.js, RESTful APIs, MVC' },
//         { category: 'Frontend', skills: 'HTML5, CSS3, Bootstrap, JavaScript' },
//         { category: 'Databases', skills: 'MySQL, MongoDB, SQLite' },
//         { category: 'Tools', skills: 'Git, GitHub, Postman, VS Code' },
//         { category: 'Others', skills: 'Problem Solving, Team Collaboration, Agile Methodology' }
//       ];

//       for (const skill of skillsData) {
//         await dbOperations.run(
//           'INSERT INTO skills (category, skills) VALUES (?, ?)',
//           [skill.category, skill.skills]
//         );
//       }
//       console.log('Skills seeded');
//     }

//     console.log('Database seeding completed successfully!');
//     process.exit(0);
//   } catch (error) {
//     console.error('Error seeding database:', error);
//     process.exit(1);
//   }
// }

// seedDatabase();