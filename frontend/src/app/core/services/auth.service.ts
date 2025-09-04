import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LoginRequest, LoginResponse } from '../models/auth.model';

const ACCESS_TOKEN_KEY = 'access_token';
const REFRESH_TOKEN_KEY = 'refresh_token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private tokenSig = signal<string | null>(localStorage.getItem(ACCESS_TOKEN_KEY));

  token = computed(() => this.tokenSig());
  isLoggedIn = computed(() => !!this.tokenSig());

  constructor(private http: HttpClient) {}

  login(payload: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(
      `${environment.apiBaseUrl}/auth/login`,
      payload
    ).pipe(
      tap(res => {
        if (res.accessToken) {
          localStorage.setItem(ACCESS_TOKEN_KEY, res.accessToken);
          localStorage.setItem(REFRESH_TOKEN_KEY, res.refreshToken);
          localStorage.setItem('user_id', res.id.toString());
          localStorage.setItem('email', res.email);

          this.tokenSig.set(res.accessToken);
          
        }
      })
    );
  }

  logout() {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    localStorage.removeItem('user_id');
    localStorage.removeItem('email');
    this.tokenSig.set(null);
  }

  getAccessToken(): string | null {
    return localStorage.getItem(ACCESS_TOKEN_KEY);
  }

  getRefreshToken(): string | null {
    return localStorage.getItem(REFRESH_TOKEN_KEY);
  }

  updateAccessToken(newToken: string) {
    localStorage.setItem(ACCESS_TOKEN_KEY, newToken);
    this.tokenSig.set(newToken);
  }

  getEmail() {
    return localStorage.getItem('email');
  }

  getUserId(): number | null {
    const id = localStorage.getItem('user_id');
    return id ? Number(id) : null;
  }
}
