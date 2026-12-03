import { Component, InputSignal, input, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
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
  @Output() saveMovieEvent = new EventEmitter<Omit<Movie, 'id'>>();

  constructor(private formBuilder: FormBuilder) {
    this.movieForm = this.formBuilder.group({
      title: [''],
      subtitle: [''],
      director: [''],
      description: [''],
      streaming_channel: [''],
    });
  }

  onSubmit(): void {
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
