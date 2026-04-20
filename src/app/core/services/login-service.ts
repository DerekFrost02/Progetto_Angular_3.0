// src/app/core/services/login-service.ts

import { inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from '../../../environment';

/**
 * LoginService
 * Servizio centrale per la gestione del login/logout dell'utente
 * Utilizza Signals (nuova reattività di Angular) per lo stato di autenticazione
 */
@Injectable({
  providedIn: 'root'   // Singleton disponibile in tutta l'applicazione
})
export class LoginService {

  router = inject(Router);

  // Credenziali di accesso (hardcoded - solo per demo/sviluppo)
  correctUsername: string = "angular";
  correctPsw: string = "12345";

  // Signal reattivo che indica se l'utente è loggato
  // Può essere letto facilmente nei componenti con .value o con computed()
  isLogged = signal<boolean>(false);

  /**
   * Metodo chiamato quando l'utente compila il form di login
   */
  checkLogin(username: string, password: string): void {
    const condition: boolean = 
      username === this.correctUsername && 
      password === this.correctPsw;

    // Aggiorniamo lo stato reattivo
    this.isLogged.set(condition);

    if (condition) {
      // Salviamo nello Storage che l'utente è loggato
      localStorage.setItem(environment.IS_LOGGED, "true");
      
      // Reindirizziamo alla home
      this.router.navigateByUrl("");
    }
  }

  /**
   * Controlla se l'utente era già loggato (usato all'avvio dell'app)
   * Legge dal LocalStorage
   */
  checkLoginLS(): boolean {
    const condition: boolean = !!localStorage.getItem(environment.IS_LOGGED);
    this.isLogged.set(condition);
    return condition;
  }

  /**
   * Effettua il logout
   */
  logout(): void {
    localStorage.clear();           // Pulisce tutto lo storage
    this.isLogged.set(false);       // Aggiorna lo stato reattivo
    this.router.navigateByUrl("login");  // Torna alla pagina di login
  }
}