import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CartDetailComponent } from './cart-detail.component';
import {CartService} from "../../../../core/services/cart/cart.service";
import {Router} from "@angular/router";
import {CartItem} from "../../../../core/models/cart-item.model";
import {of} from "rxjs";

describe('CartDetailComponent', () => {
  let component: CartDetailComponent;
  let fixture: ComponentFixture<CartDetailComponent>;
  let cartServiceSpy: jasmine.SpyObj<CartService>;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    const cartSpy = jasmine.createSpyObj('CartService', ['cartItems$', 'removeFromCart', 'updateQuantity']);
    const routerMock = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      declarations: [CartDetailComponent],
      providers: [
        { provide: CartService, useValue: cartSpy },
        { provide: Router, useValue: routerMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CartDetailComponent);
    component = fixture.componentInstance;
    cartServiceSpy = TestBed.inject(CartService) as jasmine.SpyObj<CartService>;
    routerSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should populate cart items and update totals on init', () => {
    const mockCartItems: CartItem[] = [
      { product: { id: 1, productName: 'Produit Test', price: 10, quantity: 5, category: 'Food', isImported: false }, quantity: 2 }
    ];

    cartServiceSpy.cartItems$ = of(mockCartItems);

    component.ngOnInit();

    expect(component.cartItems.length).toBe(1);
    expect(component.totalTaxes).toBeGreaterThanOrEqual(0);
    expect(component.totalTTC).toBeGreaterThanOrEqual(0);
  });

  it('should call removeFromCart when removeItem is called', () => {
    const mockItem: CartItem = {
      product: { id: 2, productName: 'Produit 2', price: 20, quantity: 5, category: 'Books', isImported: false },
      quantity: 1
    };

    cartServiceSpy.removeFromCart.and.callFake(() => {});

    component.removeItem(mockItem);

    expect(cartServiceSpy.removeFromCart).toHaveBeenCalledWith(2);
  });

  it('should call updateQuantity on quantity change', () => {
    const mockItem: CartItem = {
      product: { id: 3, productName: 'Produit 3', price: 15, quantity: 5, category: 'Electric', isImported: true },
      quantity: 2
    };

    const event = { target: { valueAsNumber: 3 } } as any as Event;

    cartServiceSpy.updateQuantity.and.callFake(() => {});

    component.onQuantityChange(mockItem, event);

    expect(cartServiceSpy.updateQuantity).toHaveBeenCalledWith(3, 3);
  });

  it('should navigate to products page on goBackToProducts', () => {
    component.goBackToProducts();
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/']);
  });
});
