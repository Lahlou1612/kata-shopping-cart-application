import { TestBed } from '@angular/core/testing';

import { CartService } from './cart.service';
import {Product} from "../../models/product.model";

describe('CartService', () => {
  let service: CartService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CartService);
  });

  it('should add a product to the cart', () => {
    const product: Product = { id: 1, productName: 'Produit Test', price: 10, quantity: 5, category: 'Food', isImported: false };

    service.addToCart(product, 2);

    const cartItems = service.getCartItems();
    expect(cartItems.length).toBe(1);
    expect(cartItems[0].product.id).toBe(1);
    expect(cartItems[0].quantity).toBe(2);
  });

  it('should update quantity if product already exists', () => {
    const product: Product = { id: 2, productName: 'Produit 2', price: 20, quantity: 10, category: 'Books', isImported: false };

    service.addToCart(product, 1);
    service.addToCart(product, 3);

    const cartItems = service.getCartItems();
    expect(cartItems.length).toBe(1);
    expect(cartItems[0].quantity).toBe(4);
  });

  it('should remove a product from the cart', () => {
    const product: Product = { id: 3, productName: 'Produit 3', price: 15, quantity: 7, category: 'Electric', isImported: false };

    service.addToCart(product, 2);
    service.removeFromCart(3);

    const cartItems = service.getCartItems();
    expect(cartItems.length).toBe(0);
  });

  it('should update the quantity of a specific product', () => {
    const product: Product = { id: 4, productName: 'Produit 4', price: 30, quantity: 8, category: 'Parfum', isImported: true };

    service.addToCart(product, 1);
    service.updateQuantity(4, 5);

    const cartItems = service.getCartItems();
    expect(cartItems[0].quantity).toBe(5);
  });
});
