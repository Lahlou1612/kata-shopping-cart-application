import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductCardComponent } from './product-card.component';
import {ReactiveFormsModule} from "@angular/forms";

describe('ProductCardComponent', () => {
  let component: ProductCardComponent;
  let fixture: ComponentFixture<ProductCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductCardComponent],
      imports: [ReactiveFormsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(ProductCardComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize the form with quantity = 1 by default', () => {
    component.product = {
      id: 1,
      productName: 'Produit Test',
      price: 10,
      quantity: 5,
      category: 'Food',
      isImported: false
    };

    component.ngOnInit();

    const quantityControl = component.productForm.get(component.controlesNames.quantity);
    expect(quantityControl?.value).toBe(1);
    expect(quantityControl?.enabled).toBeTrue();
  });

  it('should emit addToCart event when valid quantity is added', () => {
    spyOn(component.addToCart, 'emit');

    component.product = {
      id: 2,
      productName: 'Produit 2',
      price: 20,
      quantity: 10,
      category: 'Books',
      isImported: false
    };

    component.ngOnInit();

    component.productForm.get(component.controlesNames.quantity)?.setValue(2);

    component.onAddToCart();

    expect(component.addToCart.emit).toHaveBeenCalledWith({
      product: component.product,
      quantity: 2
    });
  });

  it('should disable quantity input if quantity becomes zero after adding to cart', () => {
    component.product = {
      id: 3,
      productName: 'Produit 3',
      price: 30,
      quantity: 1,
      category: 'Parfum',
      isImported: true
    };

    component.ngOnInit();

    component.productForm.get(component.controlesNames.quantity)?.setValue(1);

    component.onAddToCart();

    const quantityControl = component.productForm.get(component.controlesNames.quantity);
    expect(quantityControl?.disabled).toBeTrue();
    expect(quantityControl?.value).toBeNull();
  });

  it('should emit viewDetails event when onViewDetails is called', () => {
    spyOn(component.viewDetails, 'emit');

    component.product = {
      id: 4,
      productName: 'Produit 4',
      price: 40,
      quantity: 5,
      category: 'Electric',
      isImported: false
    };

    component.onViewDetails();

    expect(component.viewDetails.emit).toHaveBeenCalledWith(component.product);
  });
});
