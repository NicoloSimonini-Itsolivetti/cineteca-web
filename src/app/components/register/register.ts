import { Component, OnDestroy, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { LoginResponse } from '../../models/login-response';
import { Auth } from '../../services/auth';
import { Subscription } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register implements OnDestroy {
  registerForm: FormGroup;
  errorMessage = signal('');
  private subscription = new Subscription();

  constructor(
    private formBuilder: FormBuilder,
    private authService: Auth,
    private router: Router,
  ) {
    this.registerForm = this.formBuilder.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password1: ['', [Validators.required, Validators.minLength(8)]],
      password2: ['', Validators.required],
    });
  }

  onRegister(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    const { username, email, password1, password2 } = this.registerForm.value;
    if (password1 !== password2) {
      this.errorMessage.set('Le password non coincidono.');
      return;
    }

    this.errorMessage.set('');
    this.subscription.add(
      this.authService.register(username, email, password1, password2).subscribe({
        next: (response: LoginResponse) => {
          this.authService.setToken(response.key);
          this.registerForm.reset();
          this.router.navigate(['/movies']);
        },
        error: (err: HttpErrorResponse) => {
          if (err.status === 400) {
            this.errorMessage.set('Dati non validi o nome utente già registrato.');
          } else {
            this.errorMessage.set('Errore durante la registrazione.');
          }
        },
      }),
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
