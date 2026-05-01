import { Component } from '@angular/core';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  constructor(public translate: TranslationService) {}

  get projects() {
    const p = this.translate.get('projects');
    return [
      {
        label: 'E-Commerce', color: '#3b82f6', accent: '#60a5fa',
        title: p.ecommerce.title,
        points: [p.ecommerce.point1, p.ecommerce.point2, p.ecommerce.point3],
        tags: ['Angular', 'REST API', 'Auth'],
        url: 'https://e-commerce-c392.vercel.app/',
        video: 'videos/E-commerce.mp4', poster: ''
      },
      {
        label: 'Weather', color: '#8b5cf6', accent: '#a78bfa',
        title: p.weather.title,
        points: [p.weather.point1, p.weather.point2, p.weather.point3],
        tags: ['Weather API', 'Bootstrap'],
        url: 'https://ahmedmamdouhibrahim.github.io/weather-site/',
        video: 'videos/weather.mp4', poster: ''
      },
      {
        label: 'Recipes', color: '#ec4899', accent: '#f472b6',
        title: p.recipes.title,
        points: [p.recipes.point1, p.recipes.point2, p.recipes.point3],
        tags: ['Food API', 'Search & Filter'],
        url: 'https://ahmedmamdouhibrahim.github.io/food-website/',
        video: 'videos/food website.mp4', poster: ''
      },
      {
        label: 'Gaming', color: '#6366f1', accent: '#818cf8',
        title: p.gaming.title,
        points: [p.gaming.point1, p.gaming.point2, p.gaming.point3],
        tags: ['Games API', 'Genre Filter'],
        url: 'https://ahmedmamdouhibrahim.github.io/Games-Website/',
        video: 'videos/game website.mp4', poster: ''
      }
    ];
  }
}
