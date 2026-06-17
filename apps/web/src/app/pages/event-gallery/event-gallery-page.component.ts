import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-event-gallery-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="page-stack">
      <div class="content-card">
        <span class="eyebrow">Event gallery</span>
        <h2 class="section-title" style="margin-top: 0.8rem;">{{ (slug$ | async) ?? 'event-gallery' }}</h2>
        <p class="section-copy">
          Customers can browse watermarked previews here, add selected photos to an order, and continue to a GCash-friendly checkout flow.
        </p>
      </div>

      <div class="card-grid">
        <article class="mini-card" *ngFor="let photo of photos">
          <strong>{{ photo.title }}</strong>
          <p>{{ photo.caption }}</p>
          <div style="margin-top: 1rem; display: flex; justify-content: space-between; gap: 1rem; align-items: center;">
            <span class="eyebrow">{{ photo.price }}</span>
            <a class="button-secondary" [routerLink]="['/photos', photo.id]">View photo</a>
          </div>
        </article>
      </div>
    </section>
  `
})
export class EventGalleryPageComponent {
  readonly slug$ = this.route.paramMap.pipe(map((params) => params.get('slug')));

  readonly photos = [
    { id: 'sunrise-001', title: 'Finish line burst', caption: 'Watermarked preview with crowd energy and stage lighting.', price: 'PHP 149.00' },
    { id: 'sunrise-002', title: 'Golden entrance', caption: 'Portrait-style composition prepared for post-purchase delivery.', price: 'PHP 199.00' },
    { id: 'sunrise-003', title: 'Confetti frame', caption: 'Landscape crop with room for gallery thumbnail and detail view.', price: 'PHP 249.00' }
  ];

  constructor(private readonly route: ActivatedRoute) {}
}
