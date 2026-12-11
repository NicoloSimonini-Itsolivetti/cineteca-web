import { Component, OnInit, OnDestroy, signal } from '@angular/core';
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
  movieList = signal<Movie[]>([]);
  channelList = signal<StreamingChannel[]>([]);
  selectedMovie = signal<Movie | null>(null);
  alertMessage = signal('');
  alertType = signal<'success' | 'danger'>('success');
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
          this.movieList.set(movies);
        },
        error: (err: HttpErrorResponse) => {
          this.showAlert(`Errore nel caricamento dei film (${err.status}).`, 'danger');
        },
      }),
    );
  }

  onGetChannelList(): void {
    this.subscription.add(
      this.channelApi.getChannelList().subscribe({
        next: (channels: StreamingChannel[]) => {
          this.channelList.set(channels);
        },
        error: (err: HttpErrorResponse) => {
          this.showAlert(`Errore nel caricamento delle piattaforme (${err.status}).`, 'danger');
        },
      }),
    );
  }

  openCreateModal(): void {
    this.selectedMovie.set(null);
  }

  openEditModal(movie: Movie): void {
    this.selectedMovie.set({ ...movie });
  }

  onSaveMovie(movie: Omit<Movie, 'id'>): void {
    const currentMovie = this.selectedMovie();
    if (currentMovie) {
      this.subscription.add(
        this.api.updateMovie(currentMovie.id, movie).subscribe({
          next: () => {
            this.selectedMovie.set(null);
            this.showAlert('Film aggiornato con successo.', 'success');
            this.onGetMovieList();
          },
          error: (err: HttpErrorResponse) => {
            if (err.status === 403) {
              this.showAlert('Non hai i permessi per modificare questo film.', 'danger');
            } else {
              this.showAlert('Errore durante la modifica del film.', 'danger');
            }
          },
        }),
      );
      return;
    }

    this.subscription.add(
      this.api.createMovie(movie).subscribe({
        next: () => {
          this.showAlert('Film aggiunto al catalogo.', 'success');
          this.onGetMovieList();
        },
        error: () => {
          this.showAlert('Errore durante il salvataggio del film.', 'danger');
        },
      }),
    );
  }

  onDeleteMovie(movieId: number): void {
    this.subscription.add(
      this.api.deleteMovie(movieId).subscribe({
        next: () => {
          this.showAlert('Film eliminato dal catalogo.', 'success');
          this.onGetMovieList();
        },
        error: (err: HttpErrorResponse) => {
          if (err.status === 403) {
            this.showAlert('Non hai i permessi per eliminare questo film.', 'danger');
          } else {
            this.showAlert("Errore durante l'eliminazione del film.", 'danger');
          }
        },
      }),
    );
  }

  dismissAlert(): void {
    this.alertMessage.set('');
  }

  private showAlert(message: string, type: 'success' | 'danger'): void {
    this.alertMessage.set(message);
    this.alertType.set(type);
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
