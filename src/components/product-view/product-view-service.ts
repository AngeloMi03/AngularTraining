import { Injectable } from '@angular/core';
import { ProductsService } from '../../services/productsService';
import { Product } from '../../Interface/product';

@Injectable()
export class ProductViewService {
  private product : Product | undefined;

  constructor(private productService : ProductsService){

  }

  getProduct(id : number) : Product | undefined{
    const products = this.productService.getProducts();
    if(!this.product){
      this.product = products.find(p => p.id == id);
    }
    return this.product;
  }
}
