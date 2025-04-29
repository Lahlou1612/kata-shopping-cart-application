import {Component, OnInit} from '@angular/core';
import {CartItem} from "../../../../core/models/cart-item.model";
import {calculateTaxes, getTotalTaxes, getTotalTTC} from "../../../../shared/utils/tax-calculator";
import {CartService} from "../../../../core/services/cart/cart.service";
import {Router} from "@angular/router";
import {CART_TABLE_COLUMNS} from "../../../../shared/const/cart-table.const";

@Component({
  selector: 'app-cart-detail',
  templateUrl: './cart-detail.component.html',
  styleUrls: ['./cart-detail.component.css']
})
export class CartDetailComponent implements OnInit {
  columns = CART_TABLE_COLUMNS;
  cartItems: CartItem[] = [];
  totalTaxes: number = 0;
  totalTTC: number = 0;

  constructor(private cartService: CartService, private router: Router) {}

  ngOnInit(): void {
    this.cartService.cartItems$.subscribe(items => {
      this.cartItems = items;
      this.updateTotaux();
    });
  }

  /**
   * Met à jour les totaux (taxes et TTC) à partir des articles du panier
   */
  updateTotaux(): void {
    this.totalTaxes = getTotalTaxes(this.cartItems);
    this.totalTTC = getTotalTTC(this.cartItems);
  }

  /**
   * Supprime un article du panier
   */
  removeItem(item: CartItem): void {
    this.cartService.removeFromCart(item.product.id);
    this.updateTotaux();
  }

  /**
   * Met à jour la quantité d'un article
   */
  onQuantityChange(item: CartItem, event: Event): void {
    const input = event.target as HTMLInputElement;
    const newQuantity = input.valueAsNumber;

    if (!newQuantity || newQuantity <= 0 || newQuantity > item.product.quantity) return;

    this.cartService.updateQuantity(item.product.id, newQuantity);
    this.updateTotaux();
  }

  /**
   * Redirige vers la liste des produits
   */
  goBackToProducts(): void {
    this.router.navigate(['/']);
  }

  // Méthode utilitaire pour le calcul des taxes
  protected readonly calculateTaxes = calculateTaxes;
}
