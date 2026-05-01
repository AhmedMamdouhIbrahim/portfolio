import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-skills',
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills {
  constructor(public translate: TranslationService) {}

  angularSkills = [
    'Routing', 'Route Guards', 'Lazy Loading', 'Reactive Forms',
    'REST API', 'Auth & Authorization', 'Component Architecture', 'SPA'
  ];
}
