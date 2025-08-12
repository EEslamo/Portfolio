import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { PortfolioService, Objective, Experience, Project, Skills } from '../../../services/portfolio.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {
  activeTab = 'objective';
  
  tabs = [
    { key: 'objective', label: 'Objective' },
    { key: 'experience', label: 'Experience' },
    { key: 'projects', label: 'Projects' },
    { key: 'skills', label: 'Skills' }
  ];

  // Objective
  objective: Objective = {
    content: '',
    name: '',
    title: '',
    email: '',
    phone: '',
    linkedin: '',
    github: ''
  };

  // Experience
  experiences: Experience[] = [];
  currentExperience: Experience = this.getEmptyExperience();
  showExperienceForm = false;
  editingExperienceIndex = -1;
  achievementsText = '';

  // Projects
  projects: Project[] = [];
  currentProject: Project = this.getEmptyProject();
  showProjectForm = false;
  editingProjectIndex = -1;
  projectAchievementsText = '';
  technologiesText = '';
  selectedFiles: FileList | null = null;

  // Skills
  skills: Skills = {
    backend: [],
    frontend: [],
    databases: [],
    tools: [],
    others: []
  };
  backendText = '';
  frontendText = '';
  databasesText = '';
  toolsText = '';
  othersText = '';

  constructor(
    private authService: AuthService,
    private portfolioService: PortfolioService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.portfolioService.getObjective().subscribe(data => {
      if (data) this.objective = data;
    });

    this.portfolioService.getExperiences().subscribe(data => {
      this.experiences = data;
    });

    this.portfolioService.getProjects().subscribe(data => {
      this.projects = data;
    });

    this.portfolioService.getSkills().subscribe(data => {
      if (data) {
        this.skills = data;
        this.backendText = data.backend.join(', ');
        this.frontendText = data.frontend.join(', ');
        this.databasesText = data.databases.join(', ');
        this.toolsText = data.tools.join(', ');
        this.othersText = data.others.join(', ');
      }
    });
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/admin/login']);
  }

  // Objective methods
  saveObjective() {
    if (this.objective._id) {
      // Update existing objective
      this.portfolioService.updateObjective(this.objective).subscribe({
        next: () => {
          alert('Objective updated successfully!');
        },
        error: (error) => {
          console.error('Error updating objective:', error);
          alert('Error updating objective. Please try again.');
        }
      });
    } else {
      // Create new objective
      this.portfolioService.createObjective(this.objective).subscribe({
        next: (data) => {
          this.objective._id = data._id;
          alert('Objective created successfully!');
        },
        error: (error) => {
          console.error('Error creating objective:', error);
          alert('Error creating objective. Please try again.');
        }
      });
    }
  }

  deleteObjective(id: string) {
    if (confirm('Are you sure you want to delete this objective?')) {
      this.portfolioService.deleteObjective(id).subscribe({
        next: () => {
          this.loadData();
          alert('Objective deleted successfully!');
        },
        error: (error: any) => {
          console.error('Error deleting objective:', error);
          alert('Error deleting objective. Please try again.');
        }
      });
    }
  }

  // Experience methods
  getEmptyExperience(): Experience {
    return {
      name: '',
      company: '',
      achievements: [],
      certificateLink: ''
    };
  }

  addExperience() {
    this.currentExperience = this.getEmptyExperience();
    this.achievementsText = '';
    this.editingExperienceIndex = -1;
    this.showExperienceForm = true;
  }

  editExperience(index: number) {
    this.currentExperience = { ...this.experiences[index] };
    this.achievementsText = this.currentExperience.achievements.join('\n');
    this.editingExperienceIndex = index;
    this.showExperienceForm = true;
  }

  saveExperience() {
    // Validate required fields
    if (!this.currentExperience.name || !this.currentExperience.company) {
      alert('Please fill in all required fields: Name and Company');
      return;
    }

    // Process achievements
    this.currentExperience.achievements = this.achievementsText.split('\n').filter(a => a.trim());
    
    // Debug: Log the data being sent
    console.log('Experience data being sent:', this.currentExperience);
    
    if (this.editingExperienceIndex !== -1) {
      this.portfolioService.updateExperience(this.currentExperience).subscribe({
        next: () => {
        this.loadData();
        this.closeExperienceForm();
        alert('Experience updated successfully!');
        },
        error: (error) => {
          console.error('Error updating experience:', error);
          alert('Error updating experience. Please try again.');
        }
      });
    } else {
      this.portfolioService.createExperience(this.currentExperience).subscribe({
        next: () => {
        this.loadData();
        this.closeExperienceForm();
        alert('Experience added successfully!');
        },
        error: (error) => {
          console.error('Error creating experience:', error);
          alert('Error creating experience. Please try again.');
        }
      });
    }
  }

  deleteExperience(id: string) {
    if (confirm('Are you sure you want to delete this experience?')) {
      this.portfolioService.deleteExperience(id).subscribe(() => {
        this.loadData();
        alert('Experience deleted successfully!');
      });
    }
  }

  closeExperienceForm() {
    this.showExperienceForm = false;
    this.editingExperienceIndex = -1;
  }

  // Project methods
  getEmptyProject(): Project {
    return {
      name: '',
      achievements: [],
      technologies: [],
      images: [],
      githubRepo: '',
      liveDemo: ''
    };
  }

  addProject() {
    this.currentProject = this.getEmptyProject();
    this.projectAchievementsText = '';
    this.technologiesText = '';
    this.editingProjectIndex = -1;
    this.showProjectForm = true;
  }

  editProject(index: number) {
    this.currentProject = { ...this.projects[index] };
    this.projectAchievementsText = this.currentProject.achievements.join('\n');
    this.technologiesText = this.currentProject.technologies.join(', ');
    this.editingProjectIndex = index;
    this.showProjectForm = true;
  }

  onFileSelect(event: any) {
    this.selectedFiles = event.target.files;
  }

  saveProject() {
    this.currentProject.achievements = this.projectAchievementsText.split('\n').filter(a => a.trim());
    this.currentProject.technologies = this.technologiesText.split(',').map(t => t.trim()).filter(t => t);

    const formData = new FormData();
    formData.append('name', this.currentProject.name);
    formData.append('achievements', JSON.stringify(this.currentProject.achievements));
    formData.append('technologies', JSON.stringify(this.currentProject.technologies));
    formData.append('githubRepo', this.currentProject.githubRepo);
    if (this.currentProject.liveDemo) {
      formData.append('liveDemo', this.currentProject.liveDemo);
    }

    if (this.selectedFiles) {
      for (let i = 0; i < this.selectedFiles.length; i++) {
        formData.append('images', this.selectedFiles[i]);
      }
    }

    if (this.editingProjectIndex !== -1 && this.currentProject._id) {
      this.portfolioService.updateProject(this.currentProject._id, formData).subscribe(() => {
        this.loadData();
        this.closeProjectForm();
        alert('Project updated successfully!');
      });
    } else {
      this.portfolioService.createProject(formData).subscribe(() => {
        this.loadData();
        this.closeProjectForm();
        alert('Project added successfully!');
      });
    }
  }

  deleteProject(id: string) {
    if (confirm('Are you sure you want to delete this project?')) {
      this.portfolioService.deleteProject(id).subscribe(() => {
        this.loadData();
        alert('Project deleted successfully!');
      });
    }
  }

  closeProjectForm() {
    this.showProjectForm = false;
    this.editingProjectIndex = -1;
    this.selectedFiles = null;
  }

  // Skills methods
  saveSkills() {
    this.skills.backend = this.backendText.split(',').map(s => s.trim()).filter(s => s);
    this.skills.frontend = this.frontendText.split(',').map(s => s.trim()).filter(s => s);
    this.skills.databases = this.databasesText.split(',').map(s => s.trim()).filter(s => s);
    this.skills.tools = this.toolsText.split(',').map(s => s.trim()).filter(s => s);
    this.skills.others = this.othersText.split(',').map(s => s.trim()).filter(s => s);

    if (this.skills._id) {
      // Update existing skills
      this.portfolioService.updateSkills(this.skills).subscribe({
        next: () => {
          alert('Skills updated successfully!');
        },
        error: (error) => {
          console.error('Error updating skills:', error);
          alert('Error updating skills. Please try again.');
        }
      });
    } else {
      // Create new skills
      this.portfolioService.createSkills(this.skills).subscribe({
        next: (data) => {
          this.skills._id = data._id;
          alert('Skills created successfully!');
        },
        error: (error) => {
          console.error('Error creating skills:', error);
          alert('Error creating skills. Please try again.');
        }
      });
    }
  }

  deleteSkills(id: string) {
    if (confirm('Are you sure you want to delete these skills?')) {
      this.portfolioService.deleteSkills(id).subscribe({
        next: () => {
          this.loadData();
          alert('Skills deleted successfully!');
        },
        error: (error) => {
          console.error('Error deleting skills:', error);
          alert('Error deleting skills. Please try again.');
        }
      });
    }
  }
}