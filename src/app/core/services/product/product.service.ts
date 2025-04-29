import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Product} from "../../models/product.model";
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private http: HttpClient) {}

  /**
   * Récupère la liste des produits depuis le fichier JSON local.
   */
  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>('assets/data/products.json');
  }

}
