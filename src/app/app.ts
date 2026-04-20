// src/app/app.ts

import { NgClass } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Router, RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { LoginService } from './core/services/login-service';

// Interfaccia per definire la struttura di ogni voce del menu
interface MenuItem {
  name: string,   // Nome da visualizzare
  path: string    // Percorso per il routing
}

@Component({
  selector: 'app-root',                    // Nome del tag HTML da usare (<app-root>)
  imports: [MatButtonModule, MatIconModule, RouterOutlet, RouterLinkWithHref, NgClass],
  templateUrl: './app.html',               // File HTML associato
  styleUrl: './app.scss'                   // File SCSS associato
})
export class App implements OnInit {

  // Injection dei servizi e Router (nuova sintassi Angular)
  router = inject(Router);
  loginService = inject(LoginService);

  // Variabili di classe
  title: string = "Angular Demo";
  versionNumber: number = 1;
  menuItems: MenuItem[] = []   // Array delle voci del menu di navigazione

  constructor() {
    // Controlla subito se l'utente è loggato leggendo il LocalStorage
    this.loginService.checkLoginLS();
  }

  ngOnInit(): void {
    // Popoliamo il menu di navigazione quando il componente viene inizializzato
    this.menuItems = [
      { name: "Home", path: "" },
      { name: "Chi siamo", path: "aaa" },
      { name: "Contatti", path: "contacts" },
      // { name: "Login", path: "login" },   // momentaneamente commentato
    ];
  }

  // Naviga alla pagina di Login
  goToLogin() {
    this.router.navigateByUrl("login");
  }

  // Verifica se il menu item corrente corrisponde alla rotta attiva
  // Usato per evidenziare la voce del menu attiva
  checkPath(item: MenuItem): boolean {
    return "/" + item.path === this.router.url;
  }

  // Metodo di esempio commentato (per dimostrazione)
  // incrementVersion() {
  //   this.versionNumber++;
  //   console.log("Invocato metodo incrementVersion");
  // }
}