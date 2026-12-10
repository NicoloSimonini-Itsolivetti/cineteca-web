import { Component, InputSignal, input, Output, EventEmitter, effect } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { StreamingChannel } from '../../models/streaming-channel';
import { Movie } from '../../models/movie';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-movie-modal',
  styleUrl: './movie-modal.css',
  templateUrl: './movie-modal.html',
})
export class MovieModal {
  movieForm: FormGroup;
  channelList: InputSignal<StreamingChannel[]> = input.required<StreamingChannel[]>();
  selectedMovie: InputSignal<Movie | null> = input<Movie | null>(null);
  @Output() saveMovieEvent = new EventEmitter<Omit<Movie, 'id'>>();

  constructor(private formBuilder: FormBuilder) {
    this.movieForm = this.formBuilder.group({
      title: ['', Validators.required],
      subtitle: [''],
      director: ['', Validators.required],
      description: ['', Validators.required],
      streaming_channel: [''],
    });

    effect(() => {
      const movie = this.selectedMovie();
      if (movie) {
        this.movieForm.reset({
          title: movie.title,
          subtitle: movie.subtitle ?? '',
          director: movie.director,
          description: movie.description,
          streaming_channel: movie.streaming_channel ? String(movie.streaming_channel) : '',
        });
      } else {
        this.movieForm.reset({
          title: '',
          subtitle: '',
          director: '',
          description: '',
          streaming_channel: '',
        });
      }
    });
  }

  onSubmit(): void {
    if (this.movieForm.invalid) {
      this.movieForm.markAllAsTouched();
      return;
    }

    const rawValue = this.movieForm.value;
    const payload: Omit<Movie, 'id'> = {
      title: rawValue.title,
      subtitle: rawValue.subtitle || null,
      director: rawValue.director,
      description: rawValue.description,
      streaming_channel: rawValue.streaming_channel ? Number(rawValue.streaming_channel) : null,
    };
    this.saveMovieEvent.emit(payload);
    this.movieForm.reset({
      title: '',
      subtitle: '',
      director: '',
      description: '',
      streaming_channel: '',
    });
  }
}
