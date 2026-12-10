import { Routes } from '@angular/router';
import { MovieList } from './components/movie-list/movie-list';
import { Login } from './components/login/login';
import { authGuard } from './guards/auth-guard';
import { Register } from './components/register/register';

export const routes: Routes = [
  { path: '', redirectTo: 'movies', pathMatch: 'full' },
  { path: 'movies', component: MovieList, canActivate: [authGuard] },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
];
