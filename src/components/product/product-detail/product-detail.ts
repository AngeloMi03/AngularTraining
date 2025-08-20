import { ChangeDetectionStrategy, Component,
   input, OnInit, output, OnChanges, SimpleChanges } from '@angular/core';
import { Product } from '../../../Interface/product';
import { CommonModule } from '@angular/common';
import { Numeric } from '../../../directive/numeric/numeric';

@Component({
  selector: 'app-product-detail',
  imports: [CommonModule, Numeric],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
  changeDetection : ChangeDetectionStrategy.OnPush
})
export class ProductDetail implements OnInit, OnChanges {
  product = input<Product | undefined>();
  added = output<Product | undefined>();


  constructor(){
    console.log("product", this.product());
  }

  ngOnInit(): void {
    console.log("product", this.product());
  }

  ngOnChanges(changes: SimpleChanges): void {
    const product = changes["product"];
      //we can use product.IsFirstChanged()
      const oldvalue = product.previousValue;
      const newvalue = product.currentValue;
      console.log('Old value', oldvalue);
      console.log('New value', newvalue);
  }



  addToCart(){
    this.added.emit(this.product());
  }

  get productTitle(){
    return this.product()!.title;
  }
}
