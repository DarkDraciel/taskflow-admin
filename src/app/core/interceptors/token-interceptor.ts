import { HttpInterceptorFn } from '@angular/common/http';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {

  const token = localStorage.getItem('currentUser');
  if (token){
    const reqWithHeader = req.clone({
      setHeaders: {
        'Authorization': `Bearer ${token}`,
        'X-Audit-Key': 'S3CR3T-K3Y'
      }
    });
    return next(reqWithHeader);
  }

  return next(req);
};
