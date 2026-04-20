// src/app/app.config.ts

// ApplicationConfig → è la configurazione principale dell'applicazione Angular (nuova sintassi standalone)
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';

// provideRouter → funzione che permette di configurare il sistema di routing
import { provideRouter } from '@angular/router';

// Importiamo le rotte definite nel file app.routes.ts
import { routes } from './app.routes';


// Configurazione globale dell'applicazione
export const appConfig: ApplicationConfig = {
  
  providers: [
    // Fornisce i listener per gestire gli errori globali dell'applicazione
    // (es. errori runtime, errori nelle promise non gestite, ecc.)
    provideBrowserGlobalErrorListeners(),
    
    // Configura il Router con le rotte definite nel progetto
    // Questo è obbligatorio per far funzionare la navigazione tra le pagine
    provideRouter(routes)
  ]
};