import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-photo-detail-page',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="page-stack">
      <div class="hero-card split-layout">
        <div class="content-card" style="min-height: 320px; display: grid; place-items: center; background: linear-gradient(135deg, #d7b18f, #f7efe6);">
          <div style="text-align: center;">
            <div class="eyebrow">Watermarked preview</div>
            <p class="section-copy" style="margin-top: 1rem;">Placeholder image surface for {{ (photoId$ | async) ?? 'selected-photo' }}</p>
          </div>
        </div>
        <div style="display: grid; gap: 1rem;">
          <div class="content-card">
            <span class="eyebrow">Photo detail</span>
            <h2 class="section-title" style="margin-top: 0.8rem;">Checkout-ready photo page</h2>
            <p class="section-copy">
              This page is where customers review the watermarked asset, confirm pricing, and move into a PayMongo-powered purchase flow.
            </p>
          </div>
          <div class="content-card">
            <ul class="list-clean">
              <li class="list-row"><span>Price</span><strong>PHP 199.00</strong></li>
              <li class="list-row"><span>Event</span><strong>Summer Light Festival</strong></li>
              <li class="list-row"><span>Delivery</span><strong>My Photos after payment</strong></li>
            </ul>
            <div class="cta-row">
              <button class="button" type="button">Add to order</button>
              <button class="button-secondary" type="button">Preview watermark info</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class PhotoDetailPageComponent {
  readonly photoId$ = this.route.paramMap.pipe(map((params) => params.get('id')));

  constructor(private readonly route: ActivatedRoute) {}
}
