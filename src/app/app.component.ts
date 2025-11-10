import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <nav >
      <a routerLink="products">Products</a>
    </nav>
    <nav >
      <a routerLink="categories">Categories</a>
    </nav>
    <router-outlet></router-outlet>`,
  //templateUrl: './app.component.html',
  //styleUrl: './app.component.scss'
})
export class AppComponent {
  protected readonly title = signal('my-movie-app');
}
