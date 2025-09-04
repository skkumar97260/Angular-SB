import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Product } from '../models/product.model';
import { Observable } from 'rxjs';

export interface ApiResponse<T> {
  message: string;
  result: T;
}

@Injectable({ providedIn: 'root' })
export class ProductService extends ApiService {
  getAll(): Observable<ApiResponse<Product[]>> {
    return this.http.get<ApiResponse<Product[]>>(`${this.base}/products/all`);
  }

  getById(id: number): Observable<ApiResponse<Product>> {
    return this.http.get<ApiResponse<Product>>(`${this.base}/products?id=${id}`);
  }

  create(payload: Partial<Product>): Observable<ApiResponse<Product>> {
    return this.http.post<ApiResponse<Product>>(`${this.base}/products`, payload);
  }

  update(id: number, payload: Partial<Product>): Observable<ApiResponse<Product>> {
    return this.http.put<ApiResponse<Product>>(`${this.base}/products?id=${id}`, payload);
  }

  delete(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.base}/products?id=${id}`);
  }
}
