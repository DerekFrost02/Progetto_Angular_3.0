// src/app/core/guards/auth-guard.ts

import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { LoginService } from '../services/login-service';
import { MatSnackBar } from '@angular/material/snack-bar';

/**
 * AuthGuard (Guardia di Autenticazione)
 * 
 * Questa funzione protegge le rotte che richiedono l'utente loggato.
 * Viene utilizzata nella definizione delle rotte (app.routes.ts).
 */
export const authGuard: CanActivateFn = (route, state) => {

  // Iniettiamo i servizi e oggetti necessari usando la nuova sintassi inject()
  const loginService = inject(LoginService);
  const router = inject(Router);
  const snackbar = inject(MatSnackBar);

  // Controlliamo se l'utente è loggato
  if (loginService.isLogged()) {
    return true;                    // Permette l'accesso alla rotta
  }

  // Se NON è loggato:
  // Mostriamo un messaggio di avvertimento con Angular Material Snackbar
  snackbar.open(
    "Devi effettuare il login prima di poter visualizzare il contenuto della pagina richiesta", 
    "Chiudi", 
    {
      duration: 2000,               // Il messaggio scompare automaticamente dopo 2 secondi
    }
  );

  // Reindirizziamo l'utente alla pagina di login
  return router.createUrlTree(["/login"]);

  // Note:
  // - createUrlTree() è il modo moderno e consigliato per fare redirect nelle guardie.
  // - Alternativa classica: return false + router.navigate(['/login'])
};