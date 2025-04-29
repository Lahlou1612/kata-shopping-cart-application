import { Injectable } from '@angular/core';
import {Product} from "../../models/product.model";
import {catchError, Observable, of} from "rxjs";
import {ProductService} from "../../services/product/product.service";

@Injectable({
  providedIn: 'root'
})
export class ProductResolverService {

  constructor(private productService: ProductService) {}

  /**
   * Resolver pour charger la liste des produits avant d'activer la route.
   * Si une erreur survient, retourne un tableau vide pour ne pas bloquer la navigation.
   */
  resolve(): Observable<Product[]> {
    return this.productService.getProducts().pipe(
      catchError((error: any) => {
        console.error('Erreur lors du chargement des produits', error);
        return of([]);
      })
    );
  }

}
