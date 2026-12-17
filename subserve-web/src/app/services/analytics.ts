import { Injectable } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';

declare global {
  interface Window {
    dataLayer: any[];
    gtag?: (...args: any[]) => void;
  }
}

export type ConsentStatus = 'granted' | 'denied';

@Injectable({
  providedIn: 'root'
})
export class AnalyticsService {
  private readonly consentKey = 'subserve_cookie_consent';
  private routerTrackingStarted = false;

  constructor(private router: Router) {}

  getSavedConsent(): ConsentStatus | null {
    const value = localStorage.getItem(this.consentKey);
    return value === 'granted' || value === 'denied' ? value : null;
  }

  updateConsent(status: ConsentStatus): void {
    localStorage.setItem(this.consentKey, status);
    window.dataLayer = window.dataLayer || [];

    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        analytics_storage: status
      });
    } else {
      window.dataLayer.push(['consent', 'update', {
        analytics_storage: status
      }]);
    }
  }

  trackEvent(action: string, label?: string, extraParams: Record<string, any> = {}): void {
    window.dataLayer = window.dataLayer || [];
    const payload = {
      event: action,
      event_label: label,
      ...extraParams
    };

    if (typeof window.gtag === 'function') {
      window.gtag('event', action, {
        event_label: label,
        ...extraParams
      });
    } else {
      window.dataLayer.push(payload);
    }
  }

  trackPageView(url: string): void {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'page_view',
      page_path: url,
      page_location: window.location.href
    });
  }

  initRouteTracking(): void {
    if (this.routerTrackingStarted) {
      return;
    }
    this.routerTrackingStarted = true;

    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.trackPageView(event.urlAfterRedirects);
      });
  }
}