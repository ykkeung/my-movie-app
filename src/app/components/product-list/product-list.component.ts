import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService, Product } from '../../services/product.service';
import { Observable } from 'rxjs/internal/Observable';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-list.html'
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];

  constructor(private productService: ProductService) {}

  //ngOnInit(): void {
    // this.productService.getProducts().subscribe(data => (this.products = data));
  //}

  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: data => {
        console.log('___________API response:', data);
        this.products = data;
      },
      error: err => console.error('___________________API call failed:', err)
    });
  }
}
