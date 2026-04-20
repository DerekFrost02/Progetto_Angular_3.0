import { NgClass } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Router, RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { LoginService } from './core/services/login-service';

interface MenuItem {
  name: string,
  path: string
}

@Component({
  selector: 'app-root',
  imports: [MatButtonModule, MatIconModule, RouterOutlet, RouterLinkWithHref, NgClass],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  router = inject(Router);
  loginService = inject(LoginService);

  title: string = "Angular Demo";
  versionNumber: number = 1;
  menuItems: MenuItem[] = []

  constructor() {
    // this.menuItems = ["Prova"]
    // console.log("Menu nel costruttore", this.menuItems);

    this.loginService.checkLoginLS();
  }

  ngOnInit(): void {
    this.menuItems = [
      { name: "Home", path: "" },
      { name: "Chi siamo", path: "aaa" },
      { name: "Contatti", path: "contacts" },
      // { name: "Login", path: "login" },
    ]
    // console.log("Menu al ngOnInit", this.menuItems);
  }

  goToLogin() {
    this.router.navigateByUrl("login");
  }

  checkPath(item: MenuItem) {
    return "/" + item.path === this.router.url;
  }

  // incrementVersion() {
  //   // Variabile locale
  //   // let versionNumber: number = 0;
  //   this.versionNumber++; // Variabile di classe
  //   console.log("Invocato metodo incrementVersion");
  // }
}
