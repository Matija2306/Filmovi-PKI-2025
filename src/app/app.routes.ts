
import { Routes } from '@angular/router';
import { LandingComponent } from './pages/landing/landing.component';
import { LoginComponent } from './pages/login/login.component';
import { MoviesComponent } from './pages/movies/movies.component';

import { DefaultLayoutComponent } from './components/default-layout/default-layout.component';
import { ContactComponent } from './pages/contact/contact.component';
import { CartComponent } from './pages/cart/cart.component';
import { RegisterComponent } from './pages/register/register.component';
import { AuthGuard } from '../guards/auth.guard';
import { AboutComponent } from './pages/about/about.component';

export const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent},
  {
    path: '',
    component: DefaultLayoutComponent,
    canActivateChild: [AuthGuard],
    children: [
      { path: 'movies', component: MoviesComponent },
      { path: 'contact', component: ContactComponent},
      { path: 'cart', component: CartComponent},
      { path: 'about', component: AboutComponent}

    ],
  },
  { path: '**', redirectTo: '' },
];

