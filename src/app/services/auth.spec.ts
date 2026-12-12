import { TestBed } from '@angular/core/testing';
import { Auth } from './auth';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';

describe('Auth', () => {
  let service: Auth;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(Auth);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('should call login endpoint and return key', () => {
    service.login('mario', 'Password123!').subscribe((res) => {
      expect(res.key).toBe('abc123');
    });

    const req = httpMock.expectOne('http://localhost:8000/api/v1/dj-rest-auth/login/');
    expect(req.request.method).toBe('POST');
    req.flush({ key: 'abc123' });
  });
});
