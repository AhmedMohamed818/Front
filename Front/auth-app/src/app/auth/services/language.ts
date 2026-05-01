import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {

  
  isArabic = signal(false);

  constructor() {
    this.init();
  }

  
  private init() {
    let savedLang = localStorage.getItem('lang');

    if (!savedLang) {
      const browserLang = navigator.language.toLowerCase();
      savedLang = browserLang.includes('ar') ? 'ar-EG' : 'en-US';
      localStorage.setItem('lang', savedLang);
    }

    const arabic = savedLang.startsWith('ar');
    this.isArabic.set(arabic);
    document.documentElement.dir = arabic ? 'rtl' : 'ltr';
  }

  
  toggle() {
    const arabic = !this.isArabic();
    this.isArabic.set(arabic);

    const lang = arabic ? 'ar-EG' : 'en-US';
    localStorage.setItem('lang', lang);
    document.documentElement.dir = arabic ? 'rtl' : 'ltr';
  }
}