import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService, Objective, Experience, Project, Skills } from '../../services/portfolio.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  objective: Objective | null = null;
  experiences: Experience[] = [];
  projects: Project[] = [];
  skills: Skills | null = null;
  
  codeLines = [
    'const developer = {',
    '  name: "Eslam Yasser",',
    '  role: "Backend Engineer",',
    '  skills: ["PHP", "Laravel", "Express.js"],',
    '  passion: "Building scalable solutions"',
    '};'
  ];

  constructor(private portfolioService: PortfolioService) {}

  ngOnInit() {
    this.loadPortfolioData();
  }

  loadPortfolioData() {
    this.portfolioService.getObjective().subscribe(data => {
      this.objective = data;
    });

    this.portfolioService.getExperiences().subscribe(data => {
      this.experiences = data;
    });

    this.portfolioService.getProjects().subscribe(data => {
      this.projects = data;
    });

    this.portfolioService.getSkills().subscribe(data => {
      this.skills = data;
    });
  }
}