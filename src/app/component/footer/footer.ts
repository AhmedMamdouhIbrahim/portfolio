import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-footer',
  imports: [CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  currentYear = new Date().getFullYear();

  constructor(public translate: TranslationService) {}

  get socialLinks() {
    return [
      { name: 'GitHub', icon: 'github', url: 'https://github.com/AhmedMamdouhIbrahim' },
      { name: 'LinkedIn', icon: 'linkedin', url: 'https://linkedin.com/in/ahmed-mamdouh-91b44b386' },
      { name: 'Facebook', icon: 'facebook', url: 'https://www.facebook.com/share/17o2uB9EZn/?mibextid=wwXIfr' },
      { name: 'Email', icon: 'email', url: 'mailto:hamadadoha2006@gmail.com' }
    ];
  }

  get quickLinks() {
    const nav = this.translate.get('nav');
    return [
      { name: nav.home, url: '#home' },
      { name: nav.about, url: '#about' },
      { name: nav.skills, url: '#skills' },
      { name: nav.experience, url: '#experience' },
      { name: nav.projects, url: '#projects' },
      { name: nav.contact, url: '#contact' }
    ];
  }
}
