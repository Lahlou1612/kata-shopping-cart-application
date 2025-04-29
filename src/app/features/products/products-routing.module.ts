import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {ProductListComponent} from "./pages/product-list/product-list.component";
import {ProductResolverService} from "../../core/resolvers/product/product-resolver.service";
import {ProductDetailComponent} from "./pages/product-detail/product-detail.component";

const routes: Routes = [
  {
    path: '',
    component: ProductListComponent,
    resolve: {
      products: ProductResolverService
    }
  },
  {
    path: ':id',
    component: ProductDetailComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductsRoutingModule { }
