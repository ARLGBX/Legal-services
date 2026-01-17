import { Component, signal } from '@angular/core';
import { Footer } from './footer/footer'
// import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('legal-services');
}
