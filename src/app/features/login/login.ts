import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { LoginService } from '../../core/services/login-service';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, NgClass],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  loginService = inject(LoginService);

  loginStatus: string = "";
  username = new FormControl<string>("");
  password = new FormControl<string>("");

  checkLogin() {
    this.loginService.checkLogin(this.username.value ?? "", this.password.value ?? "");
    if (this.loginService.isLogged()) {
      this.loginStatus = "Login effettuato correttamente"
    } else {
      this.loginStatus = "Username e/o password errati"
    }
  }

  isValid() {
    const usernameValue: string = this.username.value ?? "";
    const passwordValue: string = this.password.value ?? "";    
    return (!!usernameValue && !usernameValue.includes(" ") && !/\d/.test(usernameValue)) ||
           (!!passwordValue && passwordValue.length < 5);
  }

  // ESERCITAZIONE: Fare in modo che i campi dei form di login reagiscano ai valori dei ReactiveForms
  // Aggiungere quindi dinamicamente un bordo rosso al campo Username nel caso in cui:
  // Non c'è valore, contiene uno spazio, contiene un numero
  // Aggiungere un bordo rosso al campo Password nel caso in cui:
  // Non c'è valore, oppure la password inserita ha meno di 5 caratteri
}
