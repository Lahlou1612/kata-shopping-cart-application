import { TestBed } from '@angular/core/testing';

import { ProductService } from './product.service';
import {HttpClientTestingModule, HttpTestingController} from "@angular/common/http/testing";
import {Product} from "../../models/product.model";

describe('ProductService', () => {
  let service: ProductService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProductService]
    });

    service = TestBed.inject(ProductService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should retrieve products from JSON file', (done) => {
    const mockProducts: Product[] = [
      { id: 1, productName: 'Produit 1', price: 10, quantity: 5, category: 'Food', isImported: false },
      { id: 2, productName: 'Produit 2', price: 20, quantity: 3, category: 'Books', isImported: true }
    ];

    service.getProducts().subscribe(products => {
      expect(products.length).toBe(2);
      expect(products).toEqual(mockProducts);
      done();
    });

    const req = httpMock.expectOne('assets/data/products.json');
    expect(req.request.method).toBe('GET');
    req.flush(mockProducts);
  });
});
