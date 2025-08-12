import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Objective {
  _id?: string;
  content: string;
  name: string;
  title: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
}

export interface Experience {
  _id?: string;
  name: string;
  company: string;
  achievements: string[];
  certificateLink?: string;
}

export interface Project {
  _id?: string;
  name: string;
  achievements: string[];
  technologies: string[];
  images: string[];
  githubRepo: string;
  liveDemo?: string;
}

export interface Skills {
  _id?: string;
  backend: string[];
  frontend: string[];
  databases: string[];
  tools: string[];
  others: string[];
}

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  private apiUrl = 'http://localhost:3000/api/portfolio';

  constructor(private http: HttpClient) {}

  // Objective
  getObjective(): Observable<Objective> {
    return this.http.get<Objective>(`${this.apiUrl}/objective`);
  }

  getObjectiveById(id: string): Observable<Objective> {
    return this.http.get<Objective>(`${this.apiUrl}/objective/${id}`);
  }

  createObjective(objective: Objective): Observable<Objective> {
    return this.http.post<Objective>(`${this.apiUrl}/objective`, objective);
  }

  updateObjective(objective: Objective): Observable<Objective> {
    if (objective._id) {
      return this.http.put<Objective>(`${this.apiUrl}/objective/${objective._id}`, objective);
    } else {
      return this.http.post<Objective>(`${this.apiUrl}/objective`, objective);
    }
  }

  deleteObjective(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/objective/${id}`);
  }

  // Experiences
  getExperiences(): Observable<Experience[]> {
    return this.http.get<Experience[]>(`${this.apiUrl}/experiences`);
  }

  createExperience(experience: Experience): Observable<Experience> {
    return this.http.post<Experience>(`${this.apiUrl}/experiences`, experience);
  }

  updateExperience(experience: Experience): Observable<Experience> {
    return this.http.put<Experience>(`${this.apiUrl}/experiences/${experience._id}`, experience);
  }

  deleteExperience(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/experiences/${id}`);
  }

  // Projects
  getProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(`${this.apiUrl}/projects`);
  }

  createProject(formData: FormData): Observable<Project> {
    return this.http.post<Project>(`${this.apiUrl}/projects`, formData);
  }

  updateProject(id: string, formData: FormData): Observable<Project> {
    return this.http.put<Project>(`${this.apiUrl}/projects/${id}`, formData);
  }

  deleteProject(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/projects/${id}`);
  }

  // Skills
  getSkills(): Observable<Skills> {
    return this.http.get<Skills>(`${this.apiUrl}/skills`);
  }

  getSkillsById(id: string): Observable<Skills> {
    return this.http.get<Skills>(`${this.apiUrl}/skills/${id}`);
  }

  createSkills(skills: Skills): Observable<Skills> {
    return this.http.post<Skills>(`${this.apiUrl}/skills`, skills);
  }

  updateSkills(skills: Skills): Observable<Skills> {
    if (skills._id) {
      return this.http.put<Skills>(`${this.apiUrl}/skills/${skills._id}`, skills);
    } else {
      return this.http.post<Skills>(`${this.apiUrl}/skills`, skills);
    }
  }

  deleteSkills(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/skills/${id}`);
  }
}