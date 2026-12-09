import { Routes } from '@angular/router';
import { MovieList } from './components/movie-list/movie-list';
import { Login } from './components/login/login';

export const routes: Routes = [
  { path: '', redirectTo: 'movies', pathMatch: 'full' },
  { path: 'movies', component: MovieList },
  { path: 'login', component: Login },
];
