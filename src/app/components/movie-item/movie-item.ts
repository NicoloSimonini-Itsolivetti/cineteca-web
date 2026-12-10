import { Component, InputSignal, input, Output, EventEmitter } from '@angular/core';
import { Movie } from '../../models/movie';
import { StreamingChannel } from '../../models/streaming-channel';

@Component({
  imports: [],
  selector: 'app-movie-item',
  styleUrl: './movie-item.css',
  templateUrl: './movie-item.html',
})
export class MovieItem {
  movie: InputSignal<Movie> = input.required<Movie>();
  channelList: InputSignal<StreamingChannel[]> = input<StreamingChannel[]>([]);
  @Output() deleteMovieEvent = new EventEmitter<Movie>();

  getChannelName(): string | null {
    const channelId = this.movie().streaming_channel;
    if (!channelId) {
      return null;
    }
    const found = this.channelList().find((c) => c.id === channelId);
    return found ? found.name : null;
  }

  deleteMovie(): void {
    this.deleteMovieEvent.emit(this.movie());
  }
}
