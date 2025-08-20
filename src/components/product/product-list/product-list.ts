import { Component, AfterViewInit, viewChild, OnInit, inject } from '@angular/core';
import { Product } from '../../../Interface/product';
import { ProductDetail } from '../product-detail/product-detail';
import { SortPipe } from '../../../pipe/sort-pipe';
import { ProductsService } from '../../../services/productsService';
import { Favorites } from '../../favorites/favorites';
import { ProductView } from '../../product-view/product-view';

@Component({
  selector: 'app-product-list',
  imports: [ProductDetail, SortPipe, Favorites, ProductView],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
//providers : [ProductsService]
 })



export class ProductList implements OnInit , AfterViewInit {

  private productService = inject(ProductsService);

  title : string = 'hello from learning angular';
  isLiked = false;
  SelectedProduct : Product | undefined;
  currentClasses = {
    star : this.isLiked
  }
  products:Product[] = [];
  prouctDetail = viewChild(ProductDetail)

  constructor(){
  }

  ngOnInit(): void {
    this.products = this.productService.getProducts();
  }

  ngAfterViewInit(): void {
    console.log("child component", this.prouctDetail()?.product());
  }

  onAdded(product :Product | undefined) {
    alert(`${product?.title} added to the cart!`);
  }
}
