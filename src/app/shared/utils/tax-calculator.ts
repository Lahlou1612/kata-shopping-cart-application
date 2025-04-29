import {Product} from "../../core/models/product.model";
import {CartItem} from "../../core/models/cart-item.model";

// Obtenir les bons taux de taxe
function getTaxRates(category: string, isImported: boolean): number[] {
  const rates: number[] = [];
  if (category === 'Books') {
    rates.push(10);
  } else if (category !== 'Food' && category !== 'Medecine') {
    rates.push(20);
  }
  if (isImported) {
    rates.push(5);
  }
  return rates;
}

// Calcul des taxes pour un produit
export function calculateTaxes(product: Product): number {
  const rates = getTaxRates(product.category, product.isImported);
  let totalTax = 0;

  for (const rate of rates) {
    const tax = (product.price * rate) / 100;
    totalTax += roundTax(tax);
  }

  return totalTax;
}

// Calcul Total Taxes
export function getTotalTaxes(cartItems: CartItem[]): number {
  return cartItems.reduce((total, item) => {
    const taxes = calculateTaxes(item.product) * item.quantity;
    return total + taxes;
  }, 0);
}

// Calcul Total TTC
export function getTotalTTC(cartItems: CartItem[]): number {
  return cartItems.reduce((total, item) => {
    const ttcUnitPrice = item.product.price + calculateTaxes(item.product);
    return total + (ttcUnitPrice * item.quantity);
  }, 0);
}

// Calcul prix TTC pour un produit
export function getTotalPrice(product: Product): number {
  const taxes = calculateTaxes(product);
  return +(product.price + taxes).toFixed(2);
}

// Arrondi aux 0.05 supérieurs
export function roundTax(amount: number): number {
  return Math.ceil(amount * 20) / 20;
}
