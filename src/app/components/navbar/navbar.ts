import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';
import { LogoutModal } from '../logout-modal/logout-modal';

@Component({
  imports: [RouterLink, LogoutModal],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  authService = inject(Auth);
}
