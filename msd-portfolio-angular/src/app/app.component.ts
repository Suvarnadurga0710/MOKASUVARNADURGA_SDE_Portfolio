import { AfterViewInit, Component, ElementRef, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html'
})
export class AppComponent implements AfterViewInit, OnDestroy {
  menuOpen = false;
  private revealObserver?: IntersectionObserver;

  constructor(private host: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    const revealTargets = this.host.nativeElement.querySelectorAll<HTMLElement>(
      '.section-heading, .about-statement, .about-description p, .fact-card, ' +
      '.experience-card, .project-heading, .project-card, .education-main, ' +
      '.education-small, .achievement-main, .achievement-item, .profiles-intro, ' +
      '.profile-card, .contact-heading, .contact-link'
    );

    revealTargets.forEach((element) => {
      element.classList.add('scroll-reveal');
      Array.from(element.children).forEach((child, index) => {
        if (child instanceof HTMLElement) {
          child.style.setProperty('--reveal-order', String(index));
        }
      });
    });

    this.revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.14,
      rootMargin: '0px 0px -45px 0px'
    });

    revealTargets.forEach((element) => this.revealObserver?.observe(element));
  }

  ngOnDestroy(): void {
    this.revealObserver?.disconnect();
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }
}
