import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AnimatedCardComponent } from './animated-card.component';
import { MapComponent } from './map.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, AnimatedCardComponent, MapComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('tarea4');
}





