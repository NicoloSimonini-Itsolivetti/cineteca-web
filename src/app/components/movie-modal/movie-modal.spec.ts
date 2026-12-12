import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MovieModal } from './movie-modal';

describe('MovieModal', () => {
  let component: MovieModal;
  let fixture: ComponentFixture<MovieModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovieModal],
    }).compileComponents();

    fixture = TestBed.createComponent(MovieModal);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('channelList', [{ id: 1, name: 'RaiPlay' }]);
    await fixture.whenStable();
  });

  it('should emit movie payload when valid', () => {
    const spy = vi.spyOn(component.saveMovieEvent, 'emit');
    component.movieForm.setValue({
      title: 'Film di Prova',
      subtitle: '',
      director: 'Regista Prova',
      description: 'Trama di prova.',
      streaming_channel: '1',
    });

    component.onSubmit();
    expect(spy).toHaveBeenCalledWith({
      title: 'Film di Prova',
      subtitle: null,
      director: 'Regista Prova',
      description: 'Trama di prova.',
      streaming_channel: 1,
    });
  });
});
