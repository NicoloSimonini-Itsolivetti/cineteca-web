import { TestBed } from '@angular/core/testing';
import { authInterceptor } from './auth-interceptor';
import { Router, provideRouter } from '@angular/router';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';

describe('authInterceptor', () => {
  let http: HttpClient;
  let httpMock: HttpTestingController;
  let router: Router;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('should attach Token header on protected API calls', () => {
    localStorage.setItem('token', 'segreto-123');
    http.get('http://localhost:8000/api/v1/movies/').subscribe();

    const req = httpMock.expectOne('http://localhost:8000/api/v1/movies/');
    expect(req.request.headers.get('Authorization')).toBe('Token segreto-123');
    req.flush([]);
  });

  it('should not attach Token header on login request', () => {
    localStorage.setItem('token', 'vecchio-token');
    http.post('http://localhost:8000/api/v1/dj-rest-auth/login/', {}).subscribe();

    const req = httpMock.expectOne('http://localhost:8000/api/v1/dj-rest-auth/login/');
    expect(req.request.headers.has('Authorization')).toBe(false);
    req.flush({ key: 'nuovo-token' });
  });

  it('should clear token on 401 but keep token on 403', () => {
    localStorage.setItem('token', 'token-attivo');
    const navSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);

    http.delete('http://localhost:8000/api/v1/movies/1/').subscribe({
      error: () => undefined,
    });
    const req403 = httpMock.expectOne('http://localhost:8000/api/v1/movies/1/');
    req403.flush({}, { status: 403, statusText: 'Forbidden' });
    expect(localStorage.getItem('token')).toBe('token-attivo');

    http.get('http://localhost:8000/api/v1/movies/').subscribe({
      error: () => undefined,
    });
    const req401 = httpMock.expectOne('http://localhost:8000/api/v1/movies/');
    req401.flush({}, { status: 401, statusText: 'Unauthorized' });
    expect(localStorage.getItem('token')).toBeNull();
    expect(navSpy).toHaveBeenCalledWith(['/login']);
  });
});
