import { Service, inject } from '@angular/core';
import { Movie } from '../models/movie';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Service()
export class MovieApi {
  readonly API_URL = 'http://localhost:8000/api/v1';
  private http = inject(HttpClient);

  getMovieList(): Observable<Movie[]> {
    return this.http.get<Movie[]>(`${this.API_URL}/movies/`);
  }

  createMovie(movie: Omit<Movie, 'id'>): Observable<Movie> {
    return this.http.post<Movie>(`${this.API_URL}/movies/`, movie);
  }

  updateMovie(movieId: number, movie: Omit<Movie, 'id'>): Observable<Movie> {
    return this.http.put<Movie>(`${this.API_URL}/movies/${movieId}/`, movie);
  }

  deleteMovie(movieId: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/movies/${movieId}/`);
  }
}
