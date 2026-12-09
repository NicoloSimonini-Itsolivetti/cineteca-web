import { Component, OnDestroy, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../../services/auth';
import { Subscription } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  imports: [],
  selector: 'app-logout-modal',
  styleUrl: './logout-modal.css',
  templateUrl: './logout-modal.html',
})
export class LogoutModal implements OnDestroy {
  private authService = inject(Auth);
  private router = inject(Router);
  private subscription = new Subscription();

  onLogout(): void {
    this.subscription.add(
      this.authService.logout().subscribe({
        next: () => {
          this.authService.clearToken();
          this.router.navigate(['/login']);
        },
        error: (err: HttpErrorResponse) => {
          console.error(`Errore durante il logout: ${err.status}`);
          this.authService.clearToken();
          this.router.navigate(['/login']);
        },
      }),
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
