import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <div class="page-shell">
      <header class="hero-card app-header">
        <div class="app-header__row">
          <a class="app-brand" routerLink="/">
            <span class="app-brand__mark">Captured</span>
            <strong>Own the moment after the finish line.</strong>
            <span>Event galleries, watermarked previews, and GCash-ready checkout.</span>
          </a>

          <nav class="app-nav">
            <a
              *ngFor="let item of navItems"
              [routerLink]="item.link"
              routerLinkActive="button"
              [routerLinkActiveOptions]="{ exact: item.exact }"
              class="button-secondary"
              [attr.aria-label]="item.label"
            >
              {{ item.label }}
            </a>
          </nav>
        </div>
      </header>

      <main>
        <router-outlet></router-outlet>
      </main>
    </div>
  `
})
export class AppComponent {
  readonly navItems = [
    { label: 'Home', link: '/', exact: true },
    { label: 'Events', link: '/events/summer-light-festival', exact: false },
    { label: 'My Photos', link: '/my-photos', exact: false },
    { label: 'Photographers', link: '/photographer', exact: false },
    { label: 'Admin', link: '/admin/events', exact: false },
    { label: 'Login', link: '/auth', exact: false }
  ];
}
