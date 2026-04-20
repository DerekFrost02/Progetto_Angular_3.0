// src/app/app.routes.ts

import { Routes } from '@angular/router';

// Importiamo i componenti che useremo nelle rotte
import { Home } from './features/home/home';
import { Login } from './features/login/login';
import { NotFound } from './features/not-found/not-found';
import { authGuard } from './core/guards/auth-guard';

/**
 * Definizione di tutte le rotte dell'applicazione
 * Questo è il file centrale di navigazione (Routing)
 */
export const routes: Routes = [

  // Rotta principale (Homepage)
  { 
    path: "", 
    component: Home 
  },

  // Rotta per la pagina di Login (accessibile a tutti)
  { 
    path: "login", 
    component: Login 
  },

  // Rotta per i Contatti con Lazy Loading + Protezione
  { 
    path: "contacts", 
    // Lazy Loading: il componente Contacts viene caricato solo quando serve
    loadComponent: () => import('./features/contacts/contacts')
                          .then(t => t.Contacts),
    
    // Protegge la rotta: solo utenti loggati possono accedere
    canActivate: [authGuard] 
  },

  // ====================== ROTTA WILDCARD ======================
  // Cattura tutte le rotte non valide / non esistenti
  { 
    path: "**", 
    component: NotFound 
  },

  // Alternativa comune al componente 404 (commentata):
  // { path: "**", redirectTo: "" },   // reindirizza alla home
];