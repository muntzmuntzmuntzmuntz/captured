import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-events-page',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="page-stack">
      <div class="content-card">
        <span class="eyebrow">Admin events</span>
        <h2 class="section-title" style="margin-top: 0.8rem;">Create and manage event lifecycles.</h2>
        <p class="section-copy">
          Admin-only creation is stubbed in the API, while this page provides the placeholder management surface for event state transitions.
        </p>
      </div>

      <div class="card-grid">
        <article class="mini-card" *ngFor="let event of events">
          <strong>{{ event.title }}</strong>
          <p>{{ event.summary }}</p>
          <div style="margin-top: 1rem;" class="eyebrow">{{ event.status }}</div>
        </article>
      </div>
    </section>
  `
})
export class AdminEventsPageComponent {
  readonly events = [
    { title: 'Summer Light Festival', summary: 'Open event with customer browsing enabled.', status: 'OPEN' },
    { title: 'City Fun Run', summary: 'Draft setup pending photographer upload window.', status: 'DRAFT' },
    { title: 'Alumni Gala', summary: 'Archived historical event for internal reference.', status: 'ARCHIVED' }
  ];
}
