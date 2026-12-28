import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('app-vagas-web');

  constructor(private auth: AuthService) {
    console.log('Autenticado:', auth.isAuthenticated());
  }
  login() {
    this.auth.login();
  }

  register() {
    this.auth.register();
  }
}