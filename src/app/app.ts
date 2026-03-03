import { Component, signal, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Home } from "./component/home/home";
import { Nav } from "./component/nav/nav";
import { Footer } from "./component/footer/footer";
import { About } from "./component/about/about";
import { Skills } from "./component/skills/skills";
import { Experince } from "./component/experince/experince";
import { Projects } from "./component/projects/projects";

@Component({
  selector: 'app-root',
  imports: [CommonModule, Home, Nav, Footer, About, Skills, Experince, Projects],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('portfolio');
  showScrollTop = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    // Show button when user scrolls down 300px
    this.showScrollTop = window.pageYOffset > 300;
  }

  scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
}
