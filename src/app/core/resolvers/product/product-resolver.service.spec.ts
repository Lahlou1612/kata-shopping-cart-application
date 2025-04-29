import { TestBed } from '@angular/core/testing';

import { ProductResolverService } from './product-resolver.service';
import {ProductService} from "../../services/product/product.service";
import {Product} from "../../models/product.model";
import {of, throwError} from "rxjs";

describe('ProductResolverService', () => {
  let resolver: ProductResolverService;
  let productServiceSpy: jasmine.SpyObj<ProductService>;

  beforeEach(() => {
    const spy = jasmine.createSpyObj('ProductService', ['getProducts']);

    TestBed.configureTestingModule({
      providers: [
        ProductResolverService,
        { provide: ProductService, useValue: spy }
      ]
    });

    resolver = TestBed.inject(ProductResolverService);
    productServiceSpy = TestBed.inject(ProductService) as jasmine.SpyObj<ProductService>;
  });

  it('should return products when ProductService returns data', (done) => {
    const mockProducts: Product[] = [
      { id: 1, productName: 'Produit Test', price: 10, quantity: 5, category: 'Food', isImported: false }
    ];
    productServiceSpy.getProducts.and.returnValue(of(mockProducts));

    resolver.resolve().subscribe(result => {
      expect(result).toEqual(mockProducts);
      done();
    });
  });

  it('should return an empty array if ProductService throws an error', (done) => {
    productServiceSpy.getProducts.and.returnValue(throwError(() => new Error('Erreur serveur')));

    resolver.resolve().subscribe(result => {
      expect(result).toEqual([]);
      done();
    });
  });
});
