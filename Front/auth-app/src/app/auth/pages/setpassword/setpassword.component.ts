import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../services/auth';
import { LanguageService } from '../../services/language';

@Component({
  selector: 'app-set-password',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './setpassword.component.html',
  styleUrls: ['../../shared/auth/auth.component.css']
})
export class SetPasswordComponent implements OnInit {

  form!: FormGroup;

  email = '';
  token = '';

  toastMessage = '';
  toastType: 'success' | 'error' = 'success';

  showPassword = false;
  loading = false;

  constructor(
    public langService: LanguageService,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private fb: FormBuilder
  ) {
    this.form = this.fb.group({
      newPassword: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngOnInit() {
    
    this.email = this.route.snapshot.queryParamMap.get('email') || '';
    this.token = this.route.snapshot.queryParamMap.get('token') || '';

    
    if (!this.email || !this.token) {
      this.router.navigate(['/login']);
      return;
    }
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  
  showToast(message: string, type: 'success' | 'error' = 'success') {
    this.toastMessage = message;
    this.toastType = type;

    setTimeout(() => {
      this.toastMessage = '';
    }, 4000);
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;

    const data = {
      email: this.email,
      token: this.token,
      newPassword: this.form.value.newPassword
    };

    this.authService.setPassword(data).subscribe({
      next: () => {
        this.loading = false; 
        this.router.navigate(['/login'], {
          state: {
            message: this.langService.isArabic()
              ? 'تم تعيين كلمة المرور بنجاح ✅'
              : 'Password set successfully ✅',
            type: 'success'
          }
        });
      },

      error: (err: any) => {
        this.loading = false; 

        let message = err.error?.message;

        if (!message && err.error?.errors) {
          const firstKey = Object.keys(err.error.errors)[0];
          message = err.error.errors[firstKey][0];
        }

        if (!message) {
          message = this.langService.isArabic() ? 'حدث خطأ ❌' : 'Something went wrong';
        }

        this.showToast(message, 'error'); 
      }
    });
  }
}