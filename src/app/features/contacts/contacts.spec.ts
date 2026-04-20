// src/app/features/contacts/contacts.spec.ts

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Contacts } from './contacts';

/**
 * Test unitari per il componente Contacts
 */
describe('Contacts', () => {

  // Dichiarazione delle variabili che useremo nei test
  let component: Contacts;           // Istanza del componente
  let fixture: ComponentFixture<Contacts>;  // Contenitore per testare il componente + template

  // beforeEach → viene eseguito prima di OGNI test
  beforeEach(async () => {
    // Configuriamo l'ambiente di testing
    await TestBed.configureTestingModule({
      imports: [Contacts],           // Importiamo il componente standalone da testare
    }).compileComponents();          // Compiliamo il componente

    // Creiamo l'istanza del componente
    fixture = TestBed.createComponent(Contacts);
    component = fixture.componentInstance;   // Otteniamo l'oggetto Contacts
    
    // Aspettiamo che tutti i dati asincroni siano caricati
    await fixture.whenStable();
  });

  // ====================== TEST PRINCIPALE ======================
  it('should create', () => {
    // Verifichiamo che il componente sia stato creato correttamente
    expect(component).toBeTruthy();
  });

});