import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';


export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  nameEn: string;
  nameAr: string;
  email: string;
  websiteUrl: string;
  phoneNumber?: string;
}

export interface SetPasswordRequest {
  email: string;
  token: string;
  newPassword: string;
}

export interface AuthResponse {
  success: boolean;
  data: {
    email: string;
    nameEn: string;
    nameAr: string;
    token?: string;
    companyId: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl = `${environment.apiUrl}/Account`;
  private companyUrl = `${environment.apiUrl}/Company`;

  constructor(private http: HttpClient) {}

  
  login(data: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/login`, data);
  }

  
  register(data: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/register`, data);
  }

  
  uploadLogo(companyId: string, logo: File): Observable<any> {
    const formData = new FormData();
    formData.append('CompanyId', companyId);
    formData.append('Logo', logo);
   
    return this.http.post(`${this.companyUrl}/upload-logo`, formData);
  }

  
  setPassword(data: SetPasswordRequest): Observable<any> {
    return this.http.post(`${this.baseUrl}/setpassword`, data);
  }
}