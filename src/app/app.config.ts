import { ApplicationConfig } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { errorInterceptor } from './core/interceptors/error.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes, withComponentInputBinding()), provideAnimationsAsync(), 
    provideHttpClient( withInterceptors([errorInterceptor]) )   // Registrar el cliente http y el interceptor
  ]  // activar withComponentInputBinding para que el @input(id) funcione automaticamente - Es la solucion al undefined al backend
};
