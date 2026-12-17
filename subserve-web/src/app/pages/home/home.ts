import { Component } from '@angular/core';
import { Footer } from '../../components/footer/footer';
import { CommonModule } from '@angular/common'; 
import { Navbar } from '../../components/navbar/navbar';
import { ProductModel } from '../../interfaces/product.model';
import { ProductService } from '../../services/product.service';
import { ProductCardComponent } from '../../components/product-card/product-card';
import { RouterLink } from '@angular/router';
import { AnalyticsService } from '../../services/analytics';

declare const gtag: ((...args: any[]) => void) | undefined;

@Component({
  selector: 'app-home',
  imports: [
    CommonModule, RouterLink
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomeComponent {
  constructor(private analytics: AnalyticsService) {}

  trackClick(action: string, label: string): void {
    this.analytics.trackEvent(action, label);
  }
}
