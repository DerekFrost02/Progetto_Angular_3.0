import { inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from '../../../environment';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  router = inject(Router);

  correctUsername: string = "angular";
  correctPsw: string = "12345";

  isLogged = signal<boolean>(false);

  checkLogin(username: string, password: string): void {
    const condition: boolean = username === this.correctUsername && password === this.correctPsw;
    this.isLogged.set(condition);

    if (condition) {
      localStorage.setItem(environment.IS_LOGGED, "true");
      this.router.navigateByUrl("");
    }
  }

  checkLoginLS() {
    const condition: boolean = !!localStorage.getItem(environment.IS_LOGGED);
    this.isLogged.set(condition);
    return condition;
  }

  logout() {
    localStorage.clear();
    this.isLogged.set(false);
    this.router.navigateByUrl("login");
  }
}
