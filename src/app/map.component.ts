import { Component } from '@angular/core';
import { MapComponent as MglMap, MarkerComponent as MglMarker } from 'ngx-mapbox-gl';

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [MglMap, MglMarker],
  template: `
    <mgl-map
      [style]="'mapbox://styles/mapbox/streets-v11'"
      [zoom]="[12]"
      [center]="[-74.5, 40]"
      [accessToken]="accessToken"
      style="height: 400px; width: 100%;">
      
      <mgl-marker
        [lngLat]="[-74.5, 40]"
        (markerClick)="onMarkerClick()">
      </mgl-marker>

    </mgl-map>
  `,
  styles: [`
    mgl-map {
      display: block;
      width: 100%;
      height: 400px;
    }
  `]
})
export class MapComponent {
  // Reemplaza por tu token real de Mapbox
  accessToken = 'TU_MAPBOX_TOKEN_REAL';

  onMarkerClick() {
    alert('Has hecho click en el marker!');
  }
}













