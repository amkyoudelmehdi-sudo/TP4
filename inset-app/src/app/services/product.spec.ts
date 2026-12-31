import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ProductService } from './product';

describe('ProductService', () => {
  let service: ProductService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ProductService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('should get the products from the backend', () => {
    let result: any;
    service.getAllProducts().subscribe((data) => (result = data));
    const req = http.expectOne('http://localhost:8083/products');
    expect(req.request.method).toBe('GET');
    req.flush([{ id: 1 }]);
    expect(result).toEqual([{ id: 1 }]);
  });

  it('should ask the backend to delete the given product', () => {
    service.deleteProduct({ id: 2 }).subscribe();
    const req = http.expectOne('http://localhost:8083/products/2');
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});
