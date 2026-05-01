import { Component, signal, HostListener, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Home } from "./component/home/home";
import { Nav } from "./component/nav/nav";
import { Footer } from "./component/footer/footer";
import { About } from "./component/about/about";
import { Skills } from "./component/skills/skills";
import { Experince } from "./component/experince/experince";
import { Projects } from "./component/projects/projects";
import { RevealService } from './services/reveal.service';

@Component({
  selector: 'app-root',
  imports: [CommonModule, Home, Nav, Footer, About, Skills, Experince, Projects],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements AfterViewInit {
  protected readonly title = signal('portfolio');
  showScrollTop = false;

  constructor(private reveal: RevealService) {}

  ngAfterViewInit() {
    // Small delay to ensure all @defer blocks have rendered
    setTimeout(() => this.reveal.init(), 300);
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.showScrollTop = window.pageYOffset > 300;
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
