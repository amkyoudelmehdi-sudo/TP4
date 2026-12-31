import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { Products } from './products';

const URL = 'http://localhost:8083/products';
const DATA = [
  { id: 1, name: 'Ordinateur Portable', price: 1300, selected: true },
  { id: 2, name: 'Imprimante Multifonction', price: 300, selected: false },
  { id: 3, name: 'Smartphone 5G', price: 800, selected: true },
];

describe('Products', () => {
  let fixture: ComponentFixture<Products>;
  let http: HttpTestingController;

  const rows = (): HTMLElement[] =>
    Array.from(fixture.nativeElement.querySelectorAll('tbody tr'));

  const answerList = async (data: any) => {
    http.expectOne({ method: 'GET', url: URL }).flush(data);
    await fixture.whenStable();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Products],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(Products);
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    http.verify();
  });

  it('should show the loading message, then the products', async () => {
    expect(fixture.nativeElement.textContent).toContain('Chargement du catalogue en cours...');
    await answerList(DATA);
    expect(rows().length).toBe(3);
    expect(rows()[0].textContent).toContain('Ordinateur Portable');
    expect(rows()[1].textContent).toContain('Non sélectionné');
  });

  it('should delete the product and reload the list when the user confirms', async () => {
    await answerList(DATA);
    vi.stubGlobal('confirm', () => true);
    rows()[1].querySelector('button')!.click();
    http.expectOne({ method: 'DELETE', url: `${URL}/2` }).flush(null);
    await answerList([DATA[0], DATA[2]]);
    expect(rows().length).toBe(2);
    expect(fixture.nativeElement.textContent).not.toContain('Imprimante Multifonction');
  });

  it('should not call the backend when the user cancels', async () => {
    await answerList(DATA);
    vi.stubGlobal('confirm', () => false);
    rows()[1].querySelector('button')!.click();
    http.expectNone(`${URL}/2`);
    expect(rows().length).toBe(3);
  });
});
