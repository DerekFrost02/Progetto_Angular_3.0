import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { LoginService } from '../services/login-service';
import { MatSnackBar } from '@angular/material/snack-bar';

export const authGuard: CanActivateFn = (route, state) => {
  const loginService = inject(LoginService);
  const router = inject(Router);
  const snackbar = inject(MatSnackBar);

  if (loginService.isLogged()) {
    return true;
  }

  snackbar.open("Devi effettuare il login prima di poter visualizzare il contenuto della pagina richiesta", "Chiudi", {
    duration: 2000
  })
  return router.createUrlTree(["/login"]);

  // Se l'utente è autenticato, allora verrà rimandato al componente dei contatti
  // In alternativa, verrà rimandato alla login e verrà visualizzato un messaggio
  // di avvertimento che chiederà di effettuare il login
};
