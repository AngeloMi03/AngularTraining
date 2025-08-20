import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductList } from '../components/product/product-list/product-list';
import { Copyright } from '../directive/copyrigth/copyright';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ProductList, Copyright ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-training-app');
}
