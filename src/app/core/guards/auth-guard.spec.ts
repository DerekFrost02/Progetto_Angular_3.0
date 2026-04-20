// src/app/core/guards/auth-guard.spec.ts

import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { authGuard } from './auth-guard';

/**
 * Test unitari per la AuthGuard
 */
describe('authGuard', () => {

  // Questa funzione permette di eseguire la guardia all'interno dell'ambiente di testing
  // È il modo moderno per testare le Functional Guards
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => authGuard(...guardParameters));

  // Viene eseguito prima di ogni test
  beforeEach(() => {
    // Configuriamo il modulo di testing (per ora vuoto perché useremo mock)
    TestBed.configureTestingModule({});
  });

  // ====================== TEST ATTUALE ======================
  it('should be created', () => {
    // Verifica semplicemente che la guardia sia definita correttamente
    expect(executeGuard).toBeTruthy();
  });

});