// src/app/features/products/product-form.component.ts
import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService, ApiResponse } from '../../../core/services/product.service';
import { Product } from '../../../core/models/product.model';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './product-form.component.html'
})
export class ProductFormComponent implements OnInit {
  id: number | null = null;
  name = signal('');
  price = signal(0);
  errorMsg = signal('');

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    if (this.id) {
      this.productService.getById(this.id).subscribe((res: ApiResponse<Product>) => {
        const p = res.result;
        this.name.set(p.name);
        this.price.set(p.price);
      });
    }
  }

  save() {
    if (!this.name() || this.price() <= 0) {
      this.errorMsg.set('Name and price are required!');
      return;
    }

    const product: Product = {
      id: this.id ?? 0,
      name: this.name(),
      price: this.price(),
      userId: this.authService.getUserId()!
    };

    if (this.id) {
      this.productService.update(this.id, product).subscribe(() => this.router.navigate(['/products']));
    } else {
      this.productService.create(product).subscribe(() => this.router.navigate(['/products']));
    }
  }
}
