import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  
  const lang = localStorage.getItem('lang') || 'en-US';

  
  const token = localStorage.getItem('token');

  
  let headers: any = {
    'Accept-Language': lang
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  
  const clonedReq = req.clone({
    setHeaders: headers
  });

  return next(clonedReq);
};