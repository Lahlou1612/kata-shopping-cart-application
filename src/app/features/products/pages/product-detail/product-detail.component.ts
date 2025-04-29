import {Component, OnInit} from '@angular/core';
import {Product} from "../../../../core/models/product.model";
import {ActivatedRoute} from "@angular/router";
import {ProductService} from "../../../../core/services/product/product.service";
import {CartService} from "../../../../core/services/cart/cart.service";

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent implements OnInit {
  product: Product | null = null;
  isLoading: boolean = true;

  constructor(private route: ActivatedRoute,
              private productService: ProductService,
              private cartService: CartService) {}

  ngOnInit(): void {
    const productId = Number(this.route.snapshot.paramMap.get('id'));

    this.productService.getProducts().subscribe(products => {
      const foundProduct = products.find(p => p.id === productId) || null;

      if (foundProduct) {
        this.product = { ...foundProduct };

        // Ajuster la quantité selon ce qu'il y a dans le panier
        const cartItem = this.cartService.getCartItems().find(item => item.product.id === productId);
        if (cartItem) {
          this.product.quantity = Math.max(this.product.quantity - cartItem.quantity, 0);
        }
      } else {
        this.product = null;
      }

      this.isLoading = false;
    });
  }

}
