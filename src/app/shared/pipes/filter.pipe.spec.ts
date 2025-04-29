import { FilterPipe } from './filter.pipe';
import {Product} from "../../core/models/product.model";

describe('FilterPipe', () => {
  let pipe: FilterPipe;

  beforeEach(() => {
    pipe = new FilterPipe();
  });

  it('should create an instance', () => {
    expect(pipe).toBeTruthy();
  });

  it('should return empty array if products is undefined or null', () => {
    expect(pipe.transform(undefined as any, 'All')).toEqual([]);
    expect(pipe.transform(null as any, 'All')).toEqual([]);
  });

  it('should return all products when selectedCategory is "All"', () => {
    const products: Product[] = [
      { id: 1, productName: 'Produit 1', price: 10, quantity: 5, category: 'Food', isImported: false },
      { id: 2, productName: 'Produit 2', price: 20, quantity: 3, category: 'Books', isImported: true }
    ];

    expect(pipe.transform(products, 'All')).toEqual(products);
  });

  it('should filter products by selected category', () => {
    const products: Product[] = [
      { id: 1, productName: 'Produit 1', price: 10, quantity: 5, category: 'Food', isImported: false },
      { id: 2, productName: 'Produit 2', price: 20, quantity: 3, category: 'Books', isImported: true }
    ];

    const result = pipe.transform(products, 'Books');

    expect(result.length).toBe(1);
    expect(result[0].category).toBe('Books');
  });
});
