import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="home-page">
      <section class="landing-hero">
        <div class="landing-hero__panel">
          <div class="landing-hero__copy">
            <span class="eyebrow eyebrow--dark">Featured event platform</span>
            <p class="landing-kicker">CAPTURED</p>
            <h2 class="landing-hero__title">
              Find your
              <span>event photos</span>
              before the adrenaline fades.
            </h2>
            <p class="landing-hero__subtitle">
              Browse watermarked race galleries, unlock paid downloads through GCash, and give photographers a fast path from upload to sale.
            </p>
            <div class="cta-row">
              <a class="button" routerLink="/events/summer-light-festival">Browse all events</a>
              <a class="button-secondary button-secondary--dark" routerLink="/photographer">Photographer portal</a>
            </div>
          </div>

          <div class="landing-hero__feature-card">
            <div class="landing-hero__feature-media">
              <div class="landing-hero__glow"></div>
              <div class="landing-hero__badge">Open now</div>
            </div>
            <div class="landing-hero__feature-body">
              <div class="landing-hero__feature-meta">Featured Event</div>
              <h3>Bacolod City Marathon 2026</h3>
              <p>Watermarked previews live, clean downloads released after verified checkout.</p>
              <div class="landing-inline-stats">
                <span>18K frames</span>
                <span>GCash checkout</span>
                <span>Instant release</span>
              </div>
            </div>
          </div>
        </div>

        <div class="thumb-strip">
          <div class="thumb-strip__header">
            <span class="thumb-strip__label">More events</span>
            <a routerLink="/events/summer-light-festival">View all</a>
          </div>
          <div class="thumb-strip__row">
            <article class="thumb-card" *ngFor="let item of heroEvents">
              <div class="thumb-card__image" [style.background]="item.cover"></div>
              <div class="thumb-card__overlay">
                <strong>{{ item.title }}</strong>
                <span>{{ item.date }}</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section class="stats-band">
        <article class="stats-band__item" *ngFor="let stat of stats">
          <strong>{{ stat.value }}</strong>
          <span>{{ stat.label }}</span>
        </article>
      </section>

      <section class="section-block">
        <div class="section-heading">
          <div>
            <span class="eyebrow">Browse</span>
            <h3 class="section-title">Recent Events</h3>
          </div>
          <p class="section-copy section-heading__copy">
            Card-driven browsing for customers, with clear entry points into event galleries and checkout-ready photo detail pages.
          </p>
        </div>
        <div class="event-grid">
          <article class="event-card" *ngFor="let event of recentEvents">
            <div class="event-card__image" [style.background]="event.cover"></div>
            <div class="event-card__body">
              <div class="event-card__topline">{{ event.city }}</div>
              <h4>{{ event.title }}</h4>
              <div class="event-card__meta">
                <span>{{ event.date }}</span>
                <span>{{ event.location }}</span>
              </div>
              <a class="event-card__link" [routerLink]="event.link">Browse photos</a>
            </div>
          </article>
        </div>
      </section>

      <section class="search-banner">
        <div class="search-banner__copy">
          <span class="eyebrow eyebrow--dark">Find yourself faster</span>
          <h3 class="section-title section-title--light">Two fast paths to the photos that matter.</h3>
          <p class="section-copy section-copy--light">
            Keep the home page anchored around discovery: event browsing first, then guided search and instant purchase access.
          </p>
          <a class="button" routerLink="/events/summer-light-festival">Start browsing</a>
        </div>
        <div class="search-banner__cards">
          <article class="search-card" *ngFor="let item of searchModes">
            <div class="search-card__number">{{ item.number }}</div>
            <div>
              <strong>{{ item.title }}</strong>
              <p>{{ item.copy }}</p>
            </div>
          </article>
        </div>
      </section>

      <section class="section-block">
        <div class="section-heading">
          <div>
            <span class="eyebrow">Coming up</span>
            <h3 class="section-title">Upcoming Events</h3>
          </div>
        </div>
        <div class="event-grid event-grid--compact">
          <article class="event-card event-card--compact" *ngFor="let event of upcomingEvents">
            <div class="event-card__image" [style.background]="event.cover"></div>
            <div class="event-card__body">
              <div class="event-card__topline">{{ event.date }}</div>
              <h4>{{ event.title }}</h4>
              <div class="event-card__meta">
                <span>{{ event.location }}</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section class="workflow-grid">
        <div class="workflow-grid__intro">
          <span class="eyebrow">How it works</span>
          <h3 class="section-title">A layout built around the event photo flow.</h3>
          <p class="section-copy">
            We're shaping the homepage around the product journey: upload, organize, preview, pay, and unlock.
          </p>
        </div>
        <article class="workflow-card" *ngFor="let step of workflow">
          <div class="workflow-card__number">{{ step.number }}</div>
          <strong>{{ step.title }}</strong>
          <p>{{ step.copy }}</p>
        </article>
      </section>

      <section class="photographer-band">
        <div class="photographer-band__copy">
          <span class="eyebrow eyebrow--dark">For photographers</span>
          <h3 class="section-title section-title--light">A cleaner sales surface for event shooters.</h3>
          <p class="section-copy section-copy--light">
            Upload to open events, manage only your own work, and let the storefront handle watermarks, checkout, and post-payment access.
          </p>
        </div>
        <div class="perk-grid">
          <article class="perk-card" *ngFor="let perk of perks">
            <span class="perk-card__tag">{{ perk.tag }}</span>
            <strong>{{ perk.title }}</strong>
            <p>{{ perk.copy }}</p>
          </article>
        </div>
      </section>

      <section class="final-band">
        <p class="final-band__marquee">BROWSE EVENTS / CLAIM YOUR SHOTS / PAY WITH GCASH / DOWNLOAD CLEAR IMAGES /</p>
        <div class="final-band__inner">
          <div>
            <span class="eyebrow">Captured</span>
            <h3 class="section-title">Event galleries built for selling, not just storing.</h3>
          </div>
          <a class="button" routerLink="/events/summer-light-festival">Open demo gallery</a>
        </div>
      </section>
    </section>
  `
})
export class HomePageComponent {
  readonly heroEvents = [
    { title: 'Sante Barley Davao Leg 2', date: 'Jun 14, 2026', cover: 'linear-gradient(135deg, #6f1d1b 0%, #bb9457 100%)' },
    { title: 'Oceanjet Run Cebu 2026', date: 'Jun 14, 2026', cover: 'linear-gradient(135deg, #0f4c5c 0%, #e36414 100%)' },
    { title: 'Tabuelan Triathlon', date: 'Jun 13, 2026', cover: 'linear-gradient(135deg, #3c6e71 0%, #d9d9d9 100%)' },
    { title: 'Bandit Ultramarathon', date: 'Jun 13, 2026', cover: 'linear-gradient(135deg, #1b263b 0%, #e0a458 100%)' },
    { title: 'RMN Freedom Run', date: 'Jun 12, 2026', cover: 'linear-gradient(135deg, #582f0e 0%, #dda15e 100%)' }
  ];

  readonly stats = [
    { value: '50K+', label: 'Preview-safe photos delivered' },
    { value: '200+', label: 'Event collections launched' },
    { value: '10K+', label: 'Athletes and attendees served' },
    { value: '99%', label: 'Smooth purchase completion target' }
  ];

  readonly recentEvents = [
    { title: 'Bacolod City Marathon 2026', city: 'Bacolod', date: 'Jun 14, 2026', location: 'Bacolod City, Philippines', link: '/events/summer-light-festival', cover: 'linear-gradient(140deg, #2b2d42 0%, #ef233c 100%)' },
    { title: 'Oceanjet Run Cebu 2026', city: 'Cebu', date: 'Jun 14, 2026', location: 'Cebu City', link: '/events/summer-light-festival', cover: 'linear-gradient(140deg, #003049 0%, #f77f00 100%)' },
    { title: 'Bandit Ultramarathon North', city: 'Danao', date: 'Jun 13, 2026', location: 'Danao City', link: '/events/summer-light-festival', cover: 'linear-gradient(140deg, #283618 0%, #bc6c25 100%)' },
    { title: 'Triathlon Subic', city: 'Subic', date: 'Jun 08, 2026', location: 'Subic, Philippines', link: '/events/summer-light-festival', cover: 'linear-gradient(140deg, #14213d 0%, #fca311 100%)' }
  ];

  readonly upcomingEvents = [
    { title: 'Anti Dengue Run', date: 'Jun 20, 2026', location: 'Iloilo City', cover: 'linear-gradient(140deg, #335c67 0%, #fff3b0 100%)' },
    { title: 'Iloilo Duathlon 2026', date: 'Jun 21, 2026', location: 'Megaworld Iloilo', cover: 'linear-gradient(140deg, #540b0e 0%, #e09f3e 100%)' },
    { title: 'Hunat Sugbo Run', date: 'Jun 21, 2026', location: 'Cebu, Philippines', cover: 'linear-gradient(140deg, #004e64 0%, #00a5cf 100%)' },
    { title: 'Tri DavOr 2026', date: 'Jun 27, 2026', location: 'Mati City, Davao Oriental', cover: 'linear-gradient(140deg, #2d3142 0%, #bfc0c0 100%)' }
  ];

  readonly searchModes = [
    { number: '01', title: 'Browse by event', copy: 'Start with the race, festival, or meet, then move into scoped galleries with watermarked previews.' },
    { number: '02', title: 'Unlock selected photos', copy: 'Build an order, pay with GCash via PayMongo, and release clean downloads into My Photos.' }
  ];

  readonly workflow = [
    { number: '01', title: 'Photographers upload', copy: 'Open events accept uploads with clear ownership rules and room for signed upload URLs later.' },
    { number: '02', title: 'Images get organized', copy: 'Original, thumbnail, and watermarked keys keep storage and delivery concerns separate.' },
    { number: '03', title: 'Customers preview and pay', copy: 'The storefront is built to guide customers from discovery into post-payment access.' }
  ];

  readonly perks = [
    { tag: 'Upload', title: 'Open-event submissions', copy: 'Photographers see the events they can actively contribute to.' },
    { tag: 'Protect', title: 'Watermarked delivery by default', copy: 'Preview images stay protected until the payment webhook marks access as complete.' },
    { tag: 'Control', title: 'Ownership-first editing', copy: 'Only the uploader should be able to edit or delete their own photos.' },
    { tag: 'Release', title: 'Download-ready fulfillment', copy: 'Paid customers receive access through My Photos and signed clear-image delivery.' }
  ];
}
