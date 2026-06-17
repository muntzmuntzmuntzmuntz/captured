import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-photographer-dashboard-page',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="page-stack">
      <div class="content-card">
        <span class="eyebrow">Photographer dashboard</span>
        <h2 class="section-title" style="margin-top: 0.8rem;">Manage uploads for open events.</h2>
        <p class="section-copy">
          This area is intended for upload URL generation, photo ownership checks, and edit or delete actions limited to the logged-in photographer.
        </p>
      </div>

      <div class="split-layout">
        <div class="content-card">
          <strong style="display: block; margin-bottom: 1rem;">Open events</strong>
          <ul class="list-clean">
            <li class="list-row"><span>Summer Light Festival</span><span class="muted">Accepting uploads</span></li>
            <li class="list-row"><span>City Fun Run</span><span class="muted">Accepting uploads</span></li>
          </ul>
        </div>
        <div class="content-card">
          <strong style="display: block; margin-bottom: 1rem;">My recent uploads</strong>
          <ul class="list-clean">
            <li class="list-row"><span>Finish line burst</span><span class="muted">Published</span></li>
            <li class="list-row"><span>Award stage close-up</span><span class="muted">Pending</span></li>
          </ul>
        </div>
      </div>
    </section>
  `
})
export class PhotographerDashboardPageComponent {}
