import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-nav',
  imports: [CommonModule],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class Nav {
  isMenuOpen = false;
  activeSection = 'home';
  isDarkMode = true;
  currentLanguage = 'en';

  constructor(public translate: TranslationService) {}

  ngOnInit() {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      const savedLanguage = localStorage.getItem('language');
      if (savedLanguage) {
        this.currentLanguage = savedLanguage;
        this.translate.setLanguage(savedLanguage);
        document.documentElement.setAttribute('lang', savedLanguage);
        if (savedLanguage === 'ar') document.documentElement.setAttribute('dir', 'rtl');
      }

      const savedTheme = localStorage.getItem('theme');
      // default is dark
      if (savedTheme === 'light') {
        this.isDarkMode = false;
        document.documentElement.classList.remove('dark');
        document.documentElement.classList.add('light');
      } else {
        this.isDarkMode = true;
        document.documentElement.classList.add('dark');
        document.documentElement.classList.remove('light');
      }
    }
  }

  toggleDarkMode() {
    this.isDarkMode = !this.isDarkMode;
    if (this.isDarkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
      localStorage.setItem('theme', 'light');
    }
  }

  get navItems() {
    const nav = this.translate.get('nav');
    return [
      { id: 'home', label: nav.home },
      { id: 'about', label: nav.about },
      { id: 'skills', label: nav.skills },
      { id: 'experience', label: nav.experience },
      { id: 'projects', label: nav.projects },
      { id: 'contact', label: nav.contact },
    ];
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  toggleLanguage() {
    if (typeof window === 'undefined') return;
    
    this.currentLanguage = this.currentLanguage === 'en' ? 'ar' : 'en';
    this.translate.setLanguage(this.currentLanguage);
    document.documentElement.setAttribute('lang', this.currentLanguage);
    
    if (this.currentLanguage === 'ar') {
      document.documentElement.setAttribute('dir', 'rtl');
    } else {
      document.documentElement.setAttribute('dir', 'ltr');
    }
  }

  scrollToSection(event: Event, sectionId: string) {
    event.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      const navHeight = 64;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - navHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      
      this.activeSection = sectionId;
    }
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const sections = ['home', 'about', 'skills', 'experience', 'projects', 'contact'];
    const scrollPosition = window.pageYOffset + 100;

    for (const section of sections) {
      const element = document.getElementById(section);
      if (element) {
        const offsetTop = element.offsetTop;
        const offsetHeight = element.offsetHeight;

        if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
          this.activeSection = section;
          break;
        }
      }
    }
  }
}
