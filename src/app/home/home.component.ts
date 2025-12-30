import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  features = [
    {
      icon: '📚',
      title: 'Cours en ligne',
      description: 'Accédez à des milliers de cours de qualité'
    },
    {
      icon: '👥',
      title: 'Communauté',
      description: 'Rejoignez une communauté d\'apprenants passionnés'
    },
    {
      icon: '🎓',
      title: 'Certificats',
      description: 'Obtenez des certificats reconnus'
    },
    {
      icon: '⚡',
      title: 'Apprentissage rapide',
      description: 'Progressez à votre propre rythme'
    }
  ];
}
