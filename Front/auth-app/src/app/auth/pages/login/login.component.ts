import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth';
import { Router, RouterLink } from '@angular/router';
import { TokenService } from '../../services/token';
import { LanguageService } from '../../services/language';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['../../shared/auth/auth.component.css']
})
export class LoginComponent implements OnInit {

  form!: FormGroup;
  errorMessage: string = '';
  showPassword: boolean = false;
  toastMessage = '';
  toastType: 'success' | 'error' = 'success';

  constructor(
    public langService: LanguageService,
    private authService: AuthService,
    private router: Router,
    private tokenService: TokenService,
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef
  ) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [false]
    });
  }
showToast(message: string, type: 'success' | 'error' = 'success') {
  this.toastMessage = message;
  this.toastType = type;
  this.cdr.detectChanges();

  setTimeout(() => {
    this.toastMessage = '';
    this.cdr.detectChanges();
  }, 4000);
}
  ngOnInit() {

    const savedEmail = localStorage.getItem('email');
    if (savedEmail) {
      this.form.patchValue({
        email: savedEmail,
        rememberMe: true
      });
    }

  
    const state = history.state;
    if (state && state.message) {
      this.toastMessage = state.message;
      this.toastType = state.type || 'success';
      this.cdr.detectChanges();

      setTimeout(() => {
        this.toastMessage = '';
        this.cdr.detectChanges();
      }, 4000);
    }
  }


  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  onSubmit() {
    this.errorMessage = '';

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { email, password, rememberMe } = this.form.value;

  
    if (rememberMe) {
      localStorage.setItem('email', email);
    } else {
      localStorage.removeItem('email');
    }

    this.authService.login({ email, password }).subscribe({
     next: (res: any) => {
  const token = res?.data?.token;

  if (token) {
    this.tokenService.setToken(token);
    this.showToast(
      this.langService.isArabic() ? 'تم تسجيل الدخول بنجاح ✅' : 'Login successful ✅',
      'success'
    );
  } else {
    this.showToast(
      this.langService.isArabic() ? 'لم يتم العثور على التوكن' : 'Token not found',
      'error'
    );
  }
},
        
      
    });
  }
}