// src/app/features/products/product-list.component.ts
import { Component, OnInit, signal } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { ProductService } from '../../../core/services/product.service';
import { Product } from '../../../core/models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [NgFor, NgIf],   // ✅ add NgIf for loading state
  templateUrl: './product-list.component.html'
})
export class ProductListComponent implements OnInit {
  products = signal<Product[]>([]);
  loading = signal(false);
  errorMsg = signal('');   // ✅ optional error handling

  constructor(
    private productService: ProductService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.loading.set(true);
    this.errorMsg.set('');

    this.productService.getAll().subscribe({
      next: (data:any) => {
        this.products.set(data?.result);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error fetching products', err);
        this.errorMsg.set('Failed to load products.');
        this.loading.set(false);
      }
    });
  }

  deleteProduct(id: number) {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.delete(id).subscribe({
        next: () => this.loadProducts(),
        error: (err) => {
          console.error('Delete failed', err);
          this.errorMsg.set('Could not delete product.');
        }
      });
    }
  }

  goToCreate() {
    this.router.navigate(['/products/create']);
  }

  goToEdit(id: number) {
    this.router.navigate([`/products/edit/${id}`]);
  }
}
