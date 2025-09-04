import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { User } from '../models/user.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UserService extends ApiService {
  getAll(): Observable<User[]> {
    return this.http.get<User[]>(`${this.base}/users/all`);
  }
  getById(id: number): Observable<User> {
    return this.http.get<User>(`${this.base}/users/${id}`);
  }
  create(payload: Partial<User>): Observable<User> {
    return this.http.post<User>(`${this.base}/users`, payload);
  }
  update(id: number, payload: Partial<User>): Observable<User> {
    return this.http.put<User>(`${this.base}/users/${id}`, payload);
  }
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/users/${id}`);
  }
}
