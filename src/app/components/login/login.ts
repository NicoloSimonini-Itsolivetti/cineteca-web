import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Auth } from '../../services/auth';
import { Subscription } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login implements OnInit, OnDestroy {
  loginForm: FormGroup;
  returnUrl = '/movies';
  private subscription = new Subscription();

  constructor(
    private formBuilder: FormBuilder,
    private activatedRoute: ActivatedRoute,
    private authService: Auth,
    private router: Router,
  ) {
    this.loginForm = this.formBuilder.group({
      username: [''],
      password: [''],
    });
  }

  ngOnInit(): void {
    this.returnUrl = this.activatedRoute.snapshot.queryParams['returnUrl'] || '/movies';
  }

  onLogin(): void {
    const { username, password } = this.loginForm.value;
    this.subscription.add(
      this.authService.login(username, password).subscribe({
        next: (response) => {
          const data = response as { key?: string };
          if (data.key) {
            localStorage.setItem('token', data.key);
          }
          this.router.navigateByUrl(this.returnUrl);
        },
        error: (err: HttpErrorResponse) => {
          console.error(`Errore login: ${err.status}`);
        },
      }),
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
