import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';
import { CookieBannerComponent } from './components/cookie-banner/cookie-banner';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, CookieBannerComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('subserve-web');
}
