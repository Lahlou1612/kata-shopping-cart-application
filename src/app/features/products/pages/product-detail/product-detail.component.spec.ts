import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductDetailComponent } from './product-detail.component';
import {ProductService} from "../../../../core/services/product/product.service";
import {CartService} from "../../../../core/services/cart/cart.service";
import {ActivatedRoute} from "@angular/router";
import {Product} from "../../../../core/models/product.model";
import {of} from "rxjs";

describe('ProductDetailComponent', () => {
  let component: ProductDetailComponent;
  let fixture: ComponentFixture<ProductDetailComponent>;
  let productServiceSpy: jasmine.SpyObj<ProductService>;
  let cartServiceSpy: jasmine.SpyObj<CartService>;

  beforeEach(async () => {
    const routeMock = {
      snapshot: {
        paramMap: {
          get: () => '1'
        }
      }
    };

    const productServiceMock = jasmine.createSpyObj('ProductService', ['getProducts']);
    const cartServiceMock = jasmine.createSpyObj('CartService', ['getCartItems']);

    await TestBed.configureTestingModule({
      declarations: [ProductDetailComponent],
      providers: [
        { provide: ActivatedRoute, useValue: routeMock },
        { provide: ProductService, useValue: productServiceMock },
        { provide: CartService, useValue: cartServiceMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ProductDetailComponent);
    component = fixture.componentInstance;
    productServiceSpy = TestBed.inject(ProductService) as jasmine.SpyObj<ProductService>;
    cartServiceSpy = TestBed.inject(CartService) as jasmine.SpyObj<CartService>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load product and adjust quantity based on cart', () => {
    const mockProducts: Product[] = [
      { id: 1, productName: 'Produit 1', price: 10, quantity: 5, category: 'Food', isImported: false }
    ];
    const mockCartItems = [
      { product: { id: 1, productName: 'Produit 1', price: 10, quantity: 5, category: 'Food', isImported: false }, quantity: 2 }
    ];

    productServiceSpy.getProducts.and.returnValue(of(mockProducts));
    cartServiceSpy.getCartItems.and.returnValue(mockCartItems);

    component.ngOnInit();

    expect(component.product).toBeTruthy();
    expect(component.product?.id).toBe(1);
    expect(component.product?.quantity).toBe(3);
    expect(component.isLoading).toBeFalse();
  });

  it('should set product to null if not found', () => {
    productServiceSpy.getProducts.and.returnValue(of([]));
    cartServiceSpy.getCartItems.and.returnValue([]);

    component.ngOnInit();

    expect(component.product).toBeNull();
    expect(component.isLoading).toBeFalse();
  });
});
