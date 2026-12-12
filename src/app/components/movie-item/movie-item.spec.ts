import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MovieItem } from './movie-item';

describe('MovieItem', () => {
  let component: MovieItem;
  let fixture: ComponentFixture<MovieItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovieItem],
    }).compileComponents();

    fixture = TestBed.createComponent(MovieItem);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('movie', {
      id: 1,
      title: 'Ladri di biciclette',
      subtitle: 'Edizione restaurata',
      director: 'Vittorio De Sica',
      description: 'Un padre e un figlio attraversano Roma.',
      streaming_channel: 1,
    });
    fixture.componentRef.setInput('channelList', [{ id: 1, name: 'RaiPlay' }]);
    await fixture.whenStable();
  });

  it('should create and show movie details', () => {
    expect(component).toBeTruthy();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Ladri di biciclette');
    expect(text).toContain('RaiPlay');
  });
});
