import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-my-photos-page',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="page-stack">
      <div class="content-card">
        <span class="eyebrow">My photos</span>
        <h2 class="section-title" style="margin-top: 0.8rem;">Purchased downloads live here.</h2>
        <p class="section-copy">
          After a verified payment webhook, customers should be able to view and download their clear files from this library.
        </p>
      </div>

      <div class="card-grid">
        <article class="mini-card" *ngFor="let item of items">
          <strong>{{ item.title }}</strong>
          <p>{{ item.description }}</p>
          <div style="margin-top: 1rem;" class="eyebrow">{{ item.status }}</div>
        </article>
      </div>
    </section>
  `
})
export class MyPhotosPageComponent {
  readonly items = [
    { title: 'Runner portrait set', description: 'Unlocked after successful checkout and webhook confirmation.', status: 'Ready for download' },
    { title: 'Stage performance pack', description: 'Customer-scoped access should rely on PhotoAccess records.', status: 'Awaiting payment' }
  ];
}
