import { Routes } from '@angular/router';

import { AdminEventsPageComponent } from './pages/admin-events/admin-events-page.component';
import { AuthPageComponent } from './pages/auth/auth-page.component';
import { EventGalleryPageComponent } from './pages/event-gallery/event-gallery-page.component';
import { HomePageComponent } from './pages/home/home-page.component';
import { MyPhotosPageComponent } from './pages/my-photos/my-photos-page.component';
import { PhotoDetailPageComponent } from './pages/photo-detail/photo-detail-page.component';
import { PhotographerDashboardPageComponent } from './pages/photographer-dashboard/photographer-dashboard-page.component';

export const routes: Routes = [
  { path: '', component: HomePageComponent },
  { path: 'events/:slug', component: EventGalleryPageComponent },
  { path: 'photos/:id', component: PhotoDetailPageComponent },
  { path: 'auth', component: AuthPageComponent },
  { path: 'my-photos', component: MyPhotosPageComponent },
  { path: 'photographer', component: PhotographerDashboardPageComponent },
  { path: 'admin/events', component: AdminEventsPageComponent },
  { path: '**', redirectTo: '' }
];
