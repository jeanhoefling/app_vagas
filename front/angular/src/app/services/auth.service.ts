import { Injectable } from '@angular/core';
import Keycloak from 'keycloak-js';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private keycloak = new Keycloak({
    url: 'http://localhost:8081',
    realm: 'app-vagas',
    clientId: 'app-vagas-angular'
  });

  init() {
    return this.keycloak.init({
      onLoad: 'check-sso',
      pkceMethod: 'S256'
    });
  }

  login() {
    return this.keycloak.login();
  }

  register() {
    return this.keycloak.register();
  }

  logout() {
    return this.keycloak.logout({
      redirectUri: window.location.origin
    });
  }

  getToken() {
    return this.keycloak.token;
  }

  isAuthenticated() {
    return this.keycloak.authenticated;
  }
}