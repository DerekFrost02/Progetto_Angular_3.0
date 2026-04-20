// src/app/app.spec.ts

// Importiamo gli strumenti necessari per scrivere i test in Angular
import { TestBed } from '@angular/core/testing';
import { App } from './app';   // Importiamo il componente principale da testare

// describe() → raggruppa una serie di test relativi allo stesso componente
describe('App', () => {

  // beforeEach() → viene eseguito prima di ogni singolo test
  beforeEach(async () => {
    // Configuriamo l'ambiente di testing per questo componente
    await TestBed.configureTestingModule({
      imports: [App],        // Importiamo il componente App (modalità standalone)
    }).compileComponents();  // Compiliamo i componenti per poterli testare
  });

  // ==================== TEST 1 ====================
  it('should create the app', () => {
    // Creiamo un'istanza del componente
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;   // Otteniamo l'istanza del componente
    
    // Verifichiamo che il componente sia stato creato correttamente
    expect(app).toBeTruthy();
  });

  // ==================== TEST 2 ====================
  it('should render title', async () => {
    // Creiamo nuovamente il componente
    const fixture = TestBed.createComponent(App);
    
    // Aspettiamo che tutti i dati asincroni siano caricati
    await fixture.whenStable();
    
    // Prendiamo l'elemento HTML renderizzato
    const compiled = fixture.nativeElement as HTMLElement;
    
    // Verifichiamo che nell'HTML ci sia un <h1> contenente il testo "Hello, angular-demo"
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, angular-demo');
  });

});