import 'zone.js'; // Necesario para Angular
import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations'; // ✅ Animaciones

// Mapbox CSS
import 'mapbox-gl/dist/mapbox-gl.css';

bootstrapApplication(App, {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    provideAnimations(), // ✅ Activa las animaciones
  ],
});




