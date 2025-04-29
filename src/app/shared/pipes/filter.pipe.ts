import { Pipe, PipeTransform } from '@angular/core';
import {Product} from "../../core/models/product.model";

/**
 * Pipe de filtrage des produits par catégorie.
 */
@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {

  transform(products: Product[], selectedCategory: string): Product[] {
    if (!products) return [];
    if (selectedCategory === 'All') return products;
    return products.filter(product => product.category === selectedCategory);
  }

}
