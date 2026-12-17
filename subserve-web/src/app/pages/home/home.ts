import { Component } from '@angular/core';
import { Footer } from '../../components/footer/footer';
import { CommonModule } from '@angular/common'; 
import { Navbar } from '../../components/navbar/navbar';
import { ProductModel } from '../../interfaces/product.model';
import { ProductService } from '../../services/product.service';
import { ProductCardComponent } from '../../components/product-card/product-card';
import { RouterLink } from '@angular/router';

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

  

  constructor(public productService: ProductService) {}

  ngOnInit() {
    //this.productService.getProducts().subscribe(data => {
      //this.productService.products = data;
      //console.log(data);
    //});
  }

  trackClick(action: string, label: string): void {
    if (typeof gtag === 'function') {
      gtag('event', action, {
        event_label: label
      });
    }
  }

}
