import {Component, OnInit} from '@angular/core';
import {Product} from "../../../../core/models/product.model";
import {ActivatedRoute, Router} from "@angular/router";
import {CartService} from "../../../../core/services/cart/cart.service";
import {PRODUCT_CATEGORIES} from "../../../../shared/const/procudt-categorie.const";

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  categories = PRODUCT_CATEGORIES;
  products: Product[] = [];
  selectedCategory: string = 'All';
  cartItemCount: number = 0;

  constructor(private route: ActivatedRoute, private cartService: CartService, private router: Router) {}

  ngOnInit(): void {
    // Récupère les produits injectés via le resolver
    this.products = this.route.snapshot.data['products'].map((p: any) => ({ ...p }));
    this.adjustProductsWithCart();

    // Souscription au compteur du panier
    this.cartService.cartItems$.subscribe(items => {
      this.cartItemCount = items.reduce((total, item) => total + item.quantity, 0);
    });
  }

  /**
   * Ajoute un produit au panier
   */
  addToCart(product: Product, quantity: number) {
    this.cartService.addToCart(product, quantity);
  }

  /**
   * Redirige vers la page de détails du produit
   */
  viewProductDetails(product: Product) {
    this.router.navigate(['/products', product.id]);
  }

  /**
   * Redirige vers la page du panier
   */
  goToCart() {
    this.router.navigate(['/cart']);
  }

  /**
   * Ajuste les quantités des produits affichés en fonction du contenu du panier
   */
  private adjustProductsWithCart(): void {
    const cartItems = this.cartService.getCartItems();

    this.products.forEach(product => {
      const cartItem = cartItems.find(item => item.product.id === product.id);
      if (cartItem) {
        product.quantity = Math.max(product.quantity - cartItem.quantity, 0);
      }
    });
  }

}
