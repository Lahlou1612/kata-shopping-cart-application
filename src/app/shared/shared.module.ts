import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductCardComponent } from './components/product-card/product-card.component';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {FilterPipe} from "./pipes/filter.pipe";

@NgModule({
  declarations: [
    ProductCardComponent,
    FilterPipe
  ],
  exports: [
    ProductCardComponent,
    FilterPipe
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class SharedModule { }
