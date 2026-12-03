import { Component, OnInit, OnDestroy } from '@angular/core';
import { Movie } from '../../models/movie';
import { MovieApi } from '../../services/movie-api';
import { Subscription } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { MovieItem } from '../movie-item/movie-item';

@Component({
  imports: [MovieItem],
  selector: 'app-movie-list',
  styleUrl: './movie-list.css',
  templateUrl: './movie-list.html',
})
export class MovieList implements OnInit, OnDestroy {
  movieList: Movie[] = [];
  private subscription = new Subscription();

  constructor(private api: MovieApi) {}

  ngOnInit(): void {
    this.onGetMovieList();
  }

  onGetMovieList(): void {
    this.subscription.add(
      this.api.getMovieList().subscribe({
        next: (movies: Movie[]) => {
          this.movieList = movies;
        },
        error: (err: HttpErrorResponse) => {
          console.error(`Errore nel caricamento dei film: ${err.status} - ${err.message}`);
        },
      }),
    );
  }

  onDeleteMovie(movieId: number): void {
    this.subscription.add(
      this.api.deleteMovie(movieId).subscribe({
        next: () => {
          this.onGetMovieList();
        },
        error: (err: HttpErrorResponse) => {
          console.error(`Errore durante l'eliminazione: ${err.status} - ${err.message}`);
        },
      }),
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
