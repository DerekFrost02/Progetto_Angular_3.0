// src/app/features/login/login.ts

import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { LoginService } from '../../core/services/login-service';
import { NgClass } from '@angular/common';

/**
 * Componente Login
 * Gestisce la pagina di autenticazione dell'utente
 */
@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, NgClass],   // ReactiveFormsModule per i form reattivi
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {

  // Iniettiamo il servizio di login
  loginService = inject(LoginService);

  // Variabili del componente
  loginStatus: string = "";                    // Messaggio di feedback (successo/errore)

  // FormControls reattivi (nuovo modo moderno senza FormGroup)
  username = new FormControl<string>("");
  password = new FormControl<string>("");

  /**
   * Metodo chiamato quando l'utente clicca sul pulsante "Login"
   */
  checkLogin() {
    // Chiamiamo il servizio passando i valori dei campi
    this.loginService.checkLogin(
      this.username.value ?? "", 
      this.password.value ?? ""
    );

    // Aggiorniamo il messaggio di stato
    if (this.loginService.isLogged()) {
      this.loginStatus = "Login effettuato correttamente";
    } else {
      this.loginStatus = "Username e/o password errati";
    }
  }

  /**
   * Metodo di validazione personalizzato
   * Restituisce true se i campi NON sono validi (per applicare classi CSS)
   */
  isValid(): boolean {
    const usernameValue: string = this.username.value ?? "";
    const passwordValue: string = this.password.value ?? "";

    // Regole di validazione:
    // Username NON valido se: vuoto, contiene spazi o numeri
    const usernameInvalid = !usernameValue || 
                           usernameValue.includes(" ") || 
                           /\d/.test(usernameValue);

    // Password NON valida se: vuota o meno di 5 caratteri
    const passwordInvalid = !passwordValue || passwordValue.length < 5;

    return usernameInvalid || passwordInvalid;
  }

  // NOTE ESERCITAZIONE (commento lasciato da te):
  // Fare in modo che i campi reagiscano dinamicamente con bordo rosso
  // quando i valori non rispettano le regole di validazione.
}