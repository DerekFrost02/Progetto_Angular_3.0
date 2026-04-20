import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Login } from './features/login/login';
import { NotFound } from './features/not-found/not-found';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
    { path: "", component: Home },
    { path: "login", component: Login },
    { path: "contacts", loadComponent: () => import('./features/contacts/contacts').then(t => t.Contacts), canActivate: [authGuard] },

    // Percorso non valido o non riconosciuto (wildcard) con componente custom
    { path: "**", component: NotFound },

    // Percorso non valido o non riconosciuto (wildcard) con redirect
    // { path: "**", redirectTo: "" },
];
