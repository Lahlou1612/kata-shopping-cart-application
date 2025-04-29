import { Injectable } from '@angular/core';
import {CartItem} from "../../models/cart-item.model";
import {BehaviorSubject} from "rxjs";
import {Product} from "../../models/product.model";

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartItemsSubject = new BehaviorSubject<CartItem[]>([]);
  cartItems$ = this.cartItemsSubject.asObservable();

  /**
   * Ajoute un produit au panier, ou met à jour la quantité si déjà présent
   */
  addToCart(product: Product, quantity: number) {
    const currentItems = this.cartItemsSubject.getValue();

    const existingItem = currentItems.find(item => item.product.id === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      const clonedProduct: Product = { ...product };
      currentItems.push({ product: clonedProduct, quantity });
    }

    this.cartItemsSubject.next([...currentItems]);
  }

  /**
   * Supprime un produit du panier selon son ID
   */
  removeFromCart(productId: number): void {
    const updatedItems = this.cartItemsSubject.getValue().filter(item => item.product.id !== productId);
    this.cartItemsSubject.next(updatedItems);
  }

  /**
   * Modifie la quantité d'un produit spécifique dans le panier
   */
  updateQuantity(productId: number, quantity: number): void {
    const updatedItems = this.cartItemsSubject.getValue().map(item => {
      if (item.product.id === productId) {
        return { ...item, quantity };
      }
      return item;
    });
    this.cartItemsSubject.next(updatedItems);
  }

  /**
   * Retourne la liste actuelle des articles du panier
   */
  getCartItems(): CartItem[] {
    return this.cartItemsSubject.getValue();
  }

}
