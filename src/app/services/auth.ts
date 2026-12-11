import { Service, signal, inject } from '@angular/core';
import { LoginResponse } from '../models/login-response';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Service()
export class Auth {
  readonly API_URL = 'http://localhost:8000/api/v1/dj-rest-auth';
  private http = inject(HttpClient);
  private loggedIn = signal<boolean>(!!localStorage.getItem('token'));

  login(username: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.API_URL}/login/`, {
      username,
      password,
    });
  }

  logout(): Observable<unknown> {
    return this.http.post(`${this.API_URL}/logout/`, {});
  }

  register(
    username: string,
    email: string,
    password1: string,
    password2: string,
  ): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.API_URL}/registration/`, {
      username,
      email,
      password1,
      password2,
    });
  }

  isLoggedIn(): boolean {
    return this.loggedIn();
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  setToken(token: string): void {
    localStorage.setItem('token', token);
    this.loggedIn.set(true);
  }

  clearToken(): void {
    localStorage.removeItem('token');
    this.loggedIn.set(false);
  }
}
