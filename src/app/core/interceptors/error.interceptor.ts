import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

// Interceptor Global
// Para no repetir try/catch en cada componente, este interceptor captura los errores del ExceptionMiddleware de .NET
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorMsg = 'Ocurrió un error inesperado';
      
      if (error.error instanceof ErrorEvent) {
        errorMsg = `Error: ${error.error.message}`;
      } else {
        // Si el backend devolvió un ProblemDetails (tu middleware)
        errorMsg = error.error?.detail || error.message;
      }
      
      // Aquí puedes usar una librería de alertas como SweetAlert2 o Toastr
      console.error('Error de API:', error.error.message || 'Error desconocido');
      return throwError(() => error);
    })
  );
};