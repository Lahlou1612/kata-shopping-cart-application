import {Product} from "../../core/models/product.model";
import {calculateTaxes, getTotalPrice, getTotalTaxes, getTotalTTC, roundTax} from "./tax-calculator";
import {CartItem} from "../../core/models/cart-item.model";

describe('Tax Calculator Utils', () => {

  it('should calculate correct tax for a non-imported, non-exempt product', () => {
    const product: Product = {
      id: 1, productName: 'Parfum', price: 100, quantity: 5, category: 'Parfum', isImported: false
    };
    expect(calculateTaxes(product)).toBeCloseTo(20, 1);
  });

  it('should calculate correct tax for an imported product', () => {
    const product: Product = {
      id: 2, productName: 'Livre Importé', price: 50, quantity: 5, category: 'Books', isImported: true
    };
    const tax = calculateTaxes(product);
    expect(tax).toBeCloseTo(7.5, 1);
  });

  it('should round tax to nearest 0.05 upwards', () => {
    expect(roundTax(1.01)).toBe(1.05);
    expect(roundTax(1.11)).toBe(1.15);
  });

  it('should calculate total taxes for cart items', () => {
    const cartItems: CartItem[] = [
      { product: { id: 1, productName: 'Parfum', price: 100, quantity: 5, category: 'Parfum', isImported: false }, quantity: 2 },
      { product: { id: 2, productName: 'Livre', price: 50, quantity: 5, category: 'Books', isImported: true }, quantity: 1 }
    ];

    const totalTaxes = getTotalTaxes(cartItems);

    expect(totalTaxes).toBeGreaterThan(0);
  });

  it('should calculate total TTC for cart items', () => {
    const cartItems: CartItem[] = [
      { product: { id: 1, productName: 'Parfum', price: 100, quantity: 5, category: 'Parfum', isImported: false }, quantity: 2 },
      { product: { id: 2, productName: 'Livre', price: 50, quantity: 5, category: 'Books', isImported: true }, quantity: 1 }
    ];

    const totalTTC = getTotalTTC(cartItems);

    expect(totalTTC).toBeGreaterThan(0);
  });

  it('should calculate total price (TTC) for a single product', () => {
    const product: Product = {
      id: 3, productName: 'Produit Test', price: 20, quantity: 5, category: 'Food', isImported: false
    };

    const priceTTC = getTotalPrice(product);

    expect(priceTTC).toBeCloseTo(20, 1);
  });

});
