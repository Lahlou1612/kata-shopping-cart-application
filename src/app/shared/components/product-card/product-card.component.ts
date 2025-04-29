import {Component, Input, Output, EventEmitter, OnInit} from '@angular/core';
import { Product } from '../../../core/models/product.model';
import {getTotalPrice} from "../../utils/tax-calculator";
import {FormBuilder, FormControl, FormGroup, Validators} from "@angular/forms";

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
})
export class ProductCardComponent implements OnInit {
  @Input() product!: Product;

  @Output() addToCart = new EventEmitter<{ product: Product, quantity: number }>();
  @Output() viewDetails = new EventEmitter<Product>();

  productForm!: FormGroup;

  public readonly controlesNames =  {
    quantity: 'quantity'
  }

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
  }

  /**
   * Initialise le formulaire avec validation de la quantité
   */
  private initForm(): void {
    this.productForm = this.fb.group({
      quantity: new FormControl(
        { value: this.product?.quantity === 0 ? null : 1, disabled: this.product?.quantity === 0 },
        [ Validators.required, Validators.min(1), Validators.max(this.product?.quantity ?? 1) ]
      )
    });
  }

  /**
   * Calcule le prix TTC du produit
   */
  get totalPriceTTC(): number {
    return getTotalPrice(this.product);
  }

  /**
   * Gestion de l'ajout au panier :
   * - Émet l'événement d'ajout
   * - Réduit la quantité disponible
   * - Met à jour la validation du formulaire
   */
  onAddToCart(): void {
    if (this.productForm.valid) {
      const quantity = this.productForm.get(this.controlesNames.quantity)?.value;
      if (quantity > 0 && quantity <= this.product.quantity) {
        this.addToCart.emit({ product: this.product, quantity });

        // Réduire la quantité disponible
        this.product.quantity -= quantity;

        // Mettre à jour les validations du champ quantity
        this.setQuantityValidators();

        if (this.product.quantity === 0) {
          const quantityControl = this.productForm.get(this.controlesNames.quantity);
          quantityControl?.disable();
          quantityControl?.setValue(null);
        }
      }
    }
  }

  /**
   * Met à jour dynamiquement les validateurs du champ quantité
   */
  private setQuantityValidators(): void {
    const quantityControl = this.productForm.get(this.controlesNames.quantity);
    if (quantityControl) {
      quantityControl.setValidators([
        Validators.required,
        Validators.min(1),
        Validators.max(this.product.quantity)
      ]);
      quantityControl.updateValueAndValidity();
    }
  }

  /**
   * Déclenche l'affichage des détails du produit
   */
  onViewDetails() {
    this.viewDetails.emit(this.product);
  }

}
