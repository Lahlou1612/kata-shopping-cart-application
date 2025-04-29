import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductListComponent } from './product-list.component';
import {Product} from "../../../../core/models/product.model";
import {ActivatedRoute, Router} from "@angular/router";
import {CartService} from "../../../../core/services/cart/cart.service";
import {FilterPipe} from "../../../../shared/pipes/filter.pipe";
import {FormsModule} from "@angular/forms";
import {of} from "rxjs";
import {SharedModule} from "../../../../shared/shared.module";

describe('ProductListComponent', () => {
  let component: ProductListComponent;
  let fixture: ComponentFixture<ProductListComponent>;
  let cartServiceSpy: jasmine.SpyObj<CartService>;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    const routeMock = {
      snapshot: {
        data: {
          products: [
            { id: 1, productName: 'Produit 1', price: 10, quantity: 5, category: 'Food', isImported: false },
            { id: 2, productName: 'Produit 2', price: 20, quantity: 3, category: 'Books', isImported: false }
          ]
        }
      }
    };

    const cartServiceMock = {
      addToCart: jasmine.createSpy('addToCart'),
      getCartItems: jasmine.createSpy('getCartItems').and.returnValue([]),
      cartItems$: of([])
    };

    const routerMock = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [FormsModule, SharedModule],
      declarations: [
        ProductListComponent,
        FilterPipe
      ],
      providers: [
        { provide: ActivatedRoute, useValue: routeMock },
        { provide: CartService, useValue: cartServiceMock },
        { provide: Router, useValue: routerMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ProductListComponent);
    component = fixture.componentInstance;

    cartServiceSpy = TestBed.inject(CartService) as jasmine.SpyObj<CartService>;
    routerSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load products from resolver', () => {
    expect(component.products.length).toBe(2);
    expect(component.products[0].productName).toBe('Produit 1');
  });

  it('should call addToCart on CartService when adding a product', () => {
    const product: Product = { id: 1, productName: 'Produit 1', price: 10, quantity: 5, category: 'Food', isImported: false };

    component.addToCart(product, 2);

    expect(cartServiceSpy.addToCart).toHaveBeenCalledWith(product, 2);
  });

  it('should navigate to product details page', () => {
    const product: Product = { id: 2, productName: 'Produit 2', price: 20, quantity: 3, category: 'Books', isImported: false };

    component.viewProductDetails(product);

    expect(routerSpy.navigate).toHaveBeenCalledWith(['/products', 2]);
  });

  it('should navigate to cart page', () => {
    component.goToCart();

    expect(routerSpy.navigate).toHaveBeenCalledWith(['/cart']);
  });
});
