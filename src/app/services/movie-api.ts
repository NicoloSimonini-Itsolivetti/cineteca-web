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

  deleteMovie(movieId: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/movies/${movieId}/`);
  }
}
