import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TokenService {

  
  setToken(token: string) {
    const expireDate = new Date();
    expireDate.setDate(expireDate.getDate() + 5); 

    localStorage.setItem('token', token);
    localStorage.setItem('token_expiry', expireDate.toISOString());
  }

  
  getToken(): string | null {
    const expiry = localStorage.getItem('token_expiry');

    if (!expiry) return null;

    const now = new Date();
    const expireDate = new Date(expiry);

  
    if (now > expireDate) {
      this.clear();
      return null;
    }

    return localStorage.getItem('token');
  }

  
  clear() {
    localStorage.removeItem('token');
    localStorage.removeItem('token_expiry');
  }
}