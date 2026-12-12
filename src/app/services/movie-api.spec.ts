import { TestBed } from '@angular/core/testing';
import { MovieApi } from './movie-api';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';

describe('MovieApi', () => {
  let service: MovieApi;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(MovieApi);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should fetch movies list', () => {
    const mockMovies = [
      {
        id: 1,
        title: 'Nuovo Cinema Paradiso',
        director: 'Giuseppe Tornatore',
        description: 'Storia di amicizia e cinema in Sicilia.',
        streaming_channel: 1,
      },
    ];

    service.getMovieList().subscribe((movies) => {
      expect(movies).toEqual(mockMovies);
    });

    const req = httpMock.expectOne('http://localhost:8000/api/v1/movies/');
    expect(req.request.method).toBe('GET');
    req.flush(mockMovies);
  });
});
