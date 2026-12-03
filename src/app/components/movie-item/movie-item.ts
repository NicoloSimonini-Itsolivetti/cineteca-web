import { Component, InputSignal, input, Output, EventEmitter } from '@angular/core';
import { Movie } from '../../models/movie';

@Component({
  imports: [],
  selector: 'app-movie-item',
  styleUrl: './movie-item.css',
  templateUrl: './movie-item.html',
})
export class MovieItem {
  movie: InputSignal<Movie> = input.required<Movie>();
  @Output() deleteMovieEvent = new EventEmitter<Movie>();

  deleteMovie(): void {
    this.deleteMovieEvent.emit(this.movie());
  }
}
