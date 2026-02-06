import { HttpInterceptorFn } from '@angular/common/http';

const API_BASE_URL = 'http://localhost:9099/api';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  let apiReq = req;
  if (!req.url.startsWith('http')) {
    apiReq = req.clone({
      url: `${API_BASE_URL}${req.url}`
    });
  }

  const token = sessionStorage.getItem('auth_token');
  if (token) {
    apiReq = apiReq.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
  }

  return next(apiReq);
};
