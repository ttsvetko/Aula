import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideFileRouter, withExtraRoutes } from '@analogjs/router';
import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideFileRouter(withExtraRoutes(routes)),
    provideClientHydration(),
  ],
};
