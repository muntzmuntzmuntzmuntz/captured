import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-auth-page',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="page-stack">
      <div class="hero-card split-layout">
        <div class="content-card">
          <span class="eyebrow">Account access</span>
          <h2 class="section-title" style="margin-top: 0.8rem;">Login or register</h2>
          <p class="section-copy">
            This placeholder keeps the customer, photographer, and admin entry point visible while JWT authentication is still being wired on the backend.
          </p>
        </div>

        <form class="content-card field-grid">
          <label>
            Email
            <input type="email" placeholder="name@example.com" />
          </label>
          <label>
            Password
            <input type="password" placeholder="Enter your password" />
          </label>
          <div class="cta-row">
            <button class="button" type="button">Login</button>
            <button class="button-secondary" type="button">Register</button>
          </div>
        </form>
      </div>
    </section>
  `
})
export class AuthPageComponent {}
