// src/app/features/contacts/contacts.ts

import { Component } from '@angular/core';

/**
 * Componente Contacts
 * Pagina visibile solo agli utenti loggati (protetta da authGuard)
 */
@Component({
  selector: 'app-contacts',           // Nome del selettore HTML → <app-contacts>
  
  imports: [],                        // Qui andranno inseriti i moduli/componenti standalone necessari
  
  templateUrl: './contacts.html',     // Template HTML associato
  styleUrl: './contacts.scss'         // File di stile SCSS associato
})
export class Contacts {
  
  // Al momento è un componente vuoto (shell)
  // Qui andranno inserite la logica, variabili, metodi, ecc.
  
}