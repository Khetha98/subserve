import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnalyticsService } from '../../services/analytics';

@Component({
  selector: 'app-cookie-banner',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cookie-banner.html',
  styleUrl: './cookie-banner.scss'
})
export class CookieBannerComponent implements OnInit {
  showBanner = false;

  constructor(private analytics: AnalyticsService) {}

  ngOnInit(): void {
    if (!this.analytics.getSavedConsent()) {
      this.showBanner = true;
    }
  }

  accept(): void {
    this.analytics.updateConsent('granted');
    this.showBanner = false;
  }

  decline(): void {
    this.analytics.updateConsent('denied');
    this.showBanner = false;
  }
}