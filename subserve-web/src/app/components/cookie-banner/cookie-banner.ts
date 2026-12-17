import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

declare const gtag: ((...args: any[]) => void) | undefined;

@Component({
  selector: 'app-cookie-banner',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="showBanner" class="fixed bottom-4 left-4 right-4 max-w-2xl mx-auto bg-[#01352c] text-[#e1eacd] px-5 py-4 rounded-xl shadow-2xl border border-[#61b390]/40 flex flex-wrap items-center justify-between gap-4 z-50">
      <p class="text-sm leading-snug flex-1 min-w-[240px]">
        We use analytics cookies to understand visitor traffic and improve Subserve Digital in line with South Africa's POPIA.
      </p>
      <div class="flex items-center gap-2">
        <button
          type="button"
          (click)="decline()"
          class="px-3.5 py-1.5 rounded-lg text-sm font-semibold border border-[#e1eacd]/40 text-[#e1eacd] hover:bg-white/10 transition-colors"
        >
          Decline
        </button>
        <button
          type="button"
          (click)="accept()"
          class="px-4 py-1.5 rounded-lg text-sm font-semibold bg-[#61b390] text-[#01352c] hover:bg-white transition-colors"
        >
          Accept
        </button>
      </div>
    </div>
  `
})
export class CookieBannerComponent implements OnInit {
  showBanner = false;

  ngOnInit(): void {
    const saved = localStorage.getItem('subserve_cookie_consent');
    if (!saved) {
      this.showBanner = true;
    }
  }

  accept(): void {
    localStorage.setItem('subserve_cookie_consent', 'granted');
    if (typeof gtag === 'function') {
      gtag('consent', 'update', { analytics_storage: 'granted' });
    }
    this.showBanner = false;
  }

  decline(): void {
    localStorage.setItem('subserve_cookie_consent', 'denied');
    if (typeof gtag === 'function') {
      gtag('consent', 'update', { analytics_storage: 'denied' });
    }
    this.showBanner = false;
  }
}