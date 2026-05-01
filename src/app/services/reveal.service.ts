import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class RevealService {
  private observer: IntersectionObserver | null = null;

  init() {
    if (typeof window === 'undefined') return;

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            this.observer?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -20px 0px' }
    );

    // Observe existing elements
    this.observeAll();

    // Watch for new elements added by @defer blocks
    const mutationObserver = new MutationObserver(() => {
      this.observeAll();
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  private observeAll() {
    document.querySelectorAll('.reveal:not(.visible), .reveal-left:not(.visible), .reveal-right:not(.visible)')
      .forEach((el) => this.observer?.observe(el));
  }
}
