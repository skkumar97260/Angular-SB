import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
export const authInterceptor: HttpInterceptorFn = (req, next) => {
    const authService = inject(AuthService);

  const token = authService.getAccessToken();
  const basicAuth =
    'Basic ' +
    btoa('sivakumar:Sk@279200');

  let newReq = req.clone({
    setHeaders: {
      Authorization: basicAuth,
      ...(token ? { Token: `Bearer ${token}` } : {})
    }
  });

  return next(newReq);
};

// import { HttpInterceptorFn } from '@angular/common/http';
// import { inject } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { catchError, switchMap, throwError } from 'rxjs';
// import { AuthService } from '../services/auth.service';
// import { environment } from '../../../environments/environment';

// export const authInterceptor: HttpInterceptorFn = (req, next) => {
//   const authService = inject(AuthService);
//   const http = inject(HttpClient);

//   const accessToken = authService.getAccessToken();
//   const basicAuth = 'Basic ' + btoa('sivakumar:Sk@279200');

//   // ✅ Always use access_token
//   let newReq = req.clone({
//     setHeaders: {
//       Authorization: basicAuth,
//       ...(accessToken ? { Token: `Bearer ${accessToken}` } : {})
//     }
//   });

//   return next(newReq).pipe(
//     catchError(err => {
//       if (err.status === 401) {
//         const refreshToken = authService.getRefreshToken();
//         if (!refreshToken) return throwError(() => err);

//         // ✅ call backend refresh endpoint
//         return http.post<{ accessToken: string }>(
//           `${environment.apiBaseUrl}/auth/refresh`,
//           { refreshToken }
//         ).pipe(
//           switchMap(res => {
//             authService.updateAccessToken(res.accessToken);

//             // retry original request with new access token
//             const retryReq = req.clone({
//               setHeaders: {
//                 Authorization: basicAuth,
//                 Token: `Bearer ${res.accessToken}`
//               }
//             });
//             return next(retryReq);
//           })
//         );
//       }
//       return throwError(() => err);
//     })
//   );
// };

