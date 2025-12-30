import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  birthDate: string;
  profession: string;
  summary: string;
  skills: string[];
  experiences: Experience[];
  education: Education[];
}

interface Experience {
  id: number;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
}

interface Education {
  id: number;
  school: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
}

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent {
  isEditing = signal(false);
  newSkill = '';

  profile: UserProfile = {
    firstName: 'Jean',
    lastName: 'Dupont',
    email: 'jean.dupont@email.com',
    phone: '+33 6 12 34 56 78',
    address: '123 Rue de la Paix',
    city: 'Paris',
    postalCode: '75001',
    country: 'France',
    birthDate: '1995-05-15',
    profession: 'Développeur Full Stack',
    summary: 'Développeur passionné avec 5 ans d\'expérience dans le développement web. Spécialisé en Angular, Node.js et bases de données.',
    skills: ['Angular', 'TypeScript', 'Node.js', 'Python', 'SQL', 'Git'],
    experiences: [
      {
        id: 1,
        company: 'Tech Solutions',
        position: 'Développeur Senior',
        startDate: '2022-01',
        endDate: 'Présent',
        description: 'Développement d\'applications web avec Angular et Node.js'
      },
      {
        id: 2,
        company: 'StartUp Innovation',
        position: 'Développeur Junior',
        startDate: '2019-06',
        endDate: '2021-12',
        description: 'Création de sites web et maintenance d\'applications existantes'
      }
    ],
    education: [
      {
        id: 1,
        school: 'Université Paris-Saclay',
        degree: 'Master',
        field: 'Informatique',
        startDate: '2017',
        endDate: '2019'
      },
      {
        id: 2,
        school: 'Université Paris-Saclay',
        degree: 'Licence',
        field: 'Informatique',
        startDate: '2014',
        endDate: '2017'
      }
    ]
  };

  constructor(private router: Router) {}

  toggleEdit() {
    this.isEditing.set(!this.isEditing());
  }

  saveProfile() {
    // Ici vous pouvez ajouter la logique pour sauvegarder vers un backend
    console.log('Profil sauvegardé:', this.profile);
    this.isEditing.set(false);
  }

  addSkill() {
    if (this.newSkill.trim() && !this.profile.skills.includes(this.newSkill.trim())) {
      this.profile.skills.push(this.newSkill.trim());
      this.newSkill = '';
    }
  }

  removeSkill(index: number) {
    this.profile.skills.splice(index, 1);
  }

  addExperience() {
    const newId = this.profile.experiences.length > 0 
      ? Math.max(...this.profile.experiences.map(e => e.id)) + 1 
      : 1;
    this.profile.experiences.unshift({
      id: newId,
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      description: ''
    });
  }

  removeExperience(index: number) {
    this.profile.experiences.splice(index, 1);
  }

  addEducation() {
    const newId = this.profile.education.length > 0 
      ? Math.max(...this.profile.education.map(e => e.id)) + 1 
      : 1;
    this.profile.education.unshift({
      id: newId,
      school: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: ''
    });
  }

  removeEducation(index: number) {
    this.profile.education.splice(index, 1);
  }

  exportToPDF() {
    const cvContent = this.generateCVHTML();
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(cvContent);
      printWindow.document.close();
      printWindow.focus();
      setTimeout(() => {
        printWindow.print();
      }, 250);
    }
  }

  private generateCVHTML(): string {
    return `
      <!DOCTYPE html>
      <html lang="fr">
      <head>
        <meta charset="UTF-8">
        <title>CV - ${this.profile.firstName} ${this.profile.lastName}</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { 
            font-family: 'Segoe UI', Arial, sans-serif; 
            line-height: 1.6; 
            color: #333;
            max-width: 800px;
            margin: 0 auto;
            padding: 40px;
          }
          .header { 
            text-align: center; 
            border-bottom: 3px solid #3b82f6;
            padding-bottom: 20px;
            margin-bottom: 30px;
          }
          .header h1 { 
            font-size: 2.5rem; 
            color: #1e40af;
            margin-bottom: 5px;
          }
          .header .profession {
            font-size: 1.2rem;
            color: #3b82f6;
            margin-bottom: 15px;
          }
          .contact-info {
            display: flex;
            justify-content: center;
            gap: 20px;
            flex-wrap: wrap;
            font-size: 0.9rem;
            color: #666;
          }
          .section { margin-bottom: 25px; }
          .section h2 { 
            font-size: 1.3rem; 
            color: #1e40af;
            border-bottom: 2px solid #e5e7eb;
            padding-bottom: 5px;
            margin-bottom: 15px;
          }
          .summary { 
            font-style: italic;
            color: #555;
            text-align: justify;
          }
          .skills-list {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
          }
          .skill-tag {
            background: #dbeafe;
            color: #1e40af;
            padding: 5px 12px;
            border-radius: 15px;
            font-size: 0.9rem;
          }
          .experience-item, .education-item {
            margin-bottom: 20px;
            padding-left: 15px;
            border-left: 3px solid #3b82f6;
          }
          .experience-item h3, .education-item h3 {
            color: #1e40af;
            font-size: 1.1rem;
          }
          .experience-item .company, .education-item .school {
            color: #3b82f6;
            font-weight: 500;
          }
          .experience-item .dates, .education-item .dates {
            color: #666;
            font-size: 0.9rem;
            margin-bottom: 5px;
          }
          .experience-item .description {
            color: #555;
            text-align: justify;
          }
          @media print {
            body { padding: 20px; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>${this.profile.firstName} ${this.profile.lastName}</h1>
          <div class="profession">${this.profile.profession}</div>
          <div class="contact-info">
            <span>📧 ${this.profile.email}</span>
            <span>📱 ${this.profile.phone}</span>
            <span>📍 ${this.profile.city}, ${this.profile.country}</span>
          </div>
        </div>

        <div class="section">
          <h2>Profil</h2>
          <p class="summary">${this.profile.summary}</p>
        </div>

        <div class="section">
          <h2>Compétences</h2>
          <div class="skills-list">
            ${this.profile.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
          </div>
        </div>

        <div class="section">
          <h2>Expériences Professionnelles</h2>
          ${this.profile.experiences.map(exp => `
            <div class="experience-item">
              <h3>${exp.position}</h3>
              <div class="company">${exp.company}</div>
              <div class="dates">${exp.startDate} - ${exp.endDate}</div>
              <p class="description">${exp.description}</p>
            </div>
          `).join('')}
        </div>

        <div class="section">
          <h2>Formation</h2>
          ${this.profile.education.map(edu => `
            <div class="education-item">
              <h3>${edu.degree} - ${edu.field}</h3>
              <div class="school">${edu.school}</div>
              <div class="dates">${edu.startDate} - ${edu.endDate}</div>
            </div>
          `).join('')}
        </div>
      </body>
      </html>
    `;
  }

  logout() {
    this.router.navigate(['/authentification']);
  }
}
