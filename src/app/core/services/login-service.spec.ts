// src/app/core/services/login-service.spec.ts

import { TestBed } from '@angular/core/testing';
import { LoginService } from './login-service';

/**
 * Test unitari per il LoginService
 */
describe('LoginService', () => {

  // Variabile che conterrà l'istanza del servizio durante i test
  let service: LoginService;

  // beforeEach → eseguito prima di ogni test
  beforeEach(() => {
    // Configuriamo l'ambiente di testing
    TestBed.configureTestingModule({
      // Per ora vuoto perché LoginService è fornito con providedIn: 'root'
    });

    // Iniettiamo il servizio per poterlo testare
    service = TestBed.inject(LoginService);
  });

  // ====================== TEST ATTUALE ======================
  it('should be created', () => {
    // Verifica di base: controlla che il servizio sia stato creato correttamente
    expect(service).toBeTruthy();
  });

});