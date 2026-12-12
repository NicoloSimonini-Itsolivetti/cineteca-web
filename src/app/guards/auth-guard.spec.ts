import { TestBed } from '@angular/core/testing';
import { authGuard } from './auth-guard';
import {
  CanActivateFn,
  Router,
  provideRouter,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
} from '@angular/router';

describe('authGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => authGuard(...guardParameters));

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideRouter([])],
    });
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should redirect to login when token is missing', () => {
    const router = TestBed.inject(Router);
    const spy = vi.spyOn(router, 'navigate').mockResolvedValue(true);

    const allowed = executeGuard(
      {} as ActivatedRouteSnapshot,
      {
        url: '/movies',
      } as RouterStateSnapshot,
    );

    expect(allowed).toBe(false);
    expect(spy).toHaveBeenCalledWith(['/login'], { queryParams: { returnUrl: '/movies' } });
  });

  it('should allow access when token exists', () => {
    localStorage.setItem('token', 'token-valido');
    const allowed = executeGuard(
      {} as ActivatedRouteSnapshot,
      {
        url: '/movies',
      } as RouterStateSnapshot,
    );

    expect(allowed).toBe(true);
  });
});
