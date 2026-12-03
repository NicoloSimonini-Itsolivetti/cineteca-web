import { Component, OnInit, OnDestroy } from '@angular/core';
import { Movie } from '../../models/movie';
import { StreamingChannel } from '../../models/streaming-channel';
import { MovieApi } from '../../services/movie-api';
import { StreamingChannelApi } from '../../services/streaming-channel-api';
import { Subscription } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { MovieItem } from '../movie-item/movie-item';
import { MovieModal } from '../movie-modal/movie-modal';

@Component({
  imports: [MovieItem, MovieModal],
  selector: 'app-movie-list',
  styleUrl: './movie-list.css',
  templateUrl: './movie-list.html',
})
export class MovieList implements OnInit, OnDestroy {
  movieList: Movie[] = [];
  channelList: StreamingChannel[] = [];
  private subscription = new Subscription();

  constructor(
    private api: MovieApi,
    private channelApi: StreamingChannelApi,
  ) {}

  ngOnInit(): void {
    this.onGetMovieList();
    this.onGetChannelList();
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

  onGetChannelList(): void {
    this.subscription.add(
      this.channelApi.getChannelList().subscribe({
        next: (channels: StreamingChannel[]) => {
          this.channelList = channels;
        },
        error: (err: HttpErrorResponse) => {
          console.error(`Errore nel caricamento dei canali: ${err.status} - ${err.message}`);
        },
      }),
    );
  }

  onSaveMovie(movie: Omit<Movie, 'id'>): void {
    this.subscription.add(
      this.api.createMovie(movie).subscribe({
        next: () => {
          this.onGetMovieList();
        },
        error: (err: HttpErrorResponse) => {
          console.error(`Errore durante la creazione: ${err.status} - ${err.message}`);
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
