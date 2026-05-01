import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';
import { LanguageService } from '../../services/language';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrls: ['../../shared/auth/auth.component.css']
})
export class RegisterComponent {

  form!: FormGroup;

  fileName: string = '';
  file!: File;
  previewUrl: string | ArrayBuffer | null = null;

  loading = false;
  toastMessage = '';
  toastType: 'success' | 'error' = 'success';

  constructor(
    public langService: LanguageService,
    private authService: AuthService,
    private router: Router,
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef
  ) {
    this.form = this.fb.group({
      nameEn: ['', Validators.required],
      nameAr: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      website: ['']
    });
  }

  
  onDrop(event: DragEvent) {
    event.preventDefault();
    const file = event.dataTransfer?.files[0];
    if (file) this.handleFile(file);
  }

  onFileSelect(event: any) {
    const file = event.target.files[0];
    if (file) this.handleFile(file);
  }

  handleFile(file: File) {
    this.file = file;
    this.fileName = file.name;

    const reader = new FileReader();
    reader.onload = () => {
      this.previewUrl = reader.result;
    };
    reader.readAsDataURL(file);
  }


  showToast(message: string, type: 'success' | 'error' = 'success') {
    this.toastMessage = message;
    this.toastType = type;
    this.cdr.detectChanges();

    setTimeout(() => {
      this.toastMessage = '';
      this.cdr.detectChanges();
    }, 5000);
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;

    const registerData = {
      nameEn: this.form.value.nameEn,
      nameAr: this.form.value.nameAr,
      email: this.form.value.email,
      phoneNumber: this.form.value.phone,
      websiteUrl: this.form.value.website || ''
    };

    this.authService.register(registerData).subscribe({
      next: (res: any) => {
        const companyId = res?.data?.companyId;

  
        if (this.file && companyId) {
          this.authService.uploadLogo(companyId, this.file).subscribe({
            next: (res: any) => {
              console.log('UPLOAD LOGO RESPONSE 👉', res);
              this.loading = false;
              this.showToast(
                this.langService.isArabic() ? 'تم التسجيل بنجاح ✅' : 'Registered successfully ✅',
                'success'
              );
              setTimeout(() => this.router.navigate(['/login']), 1500);
            },
            error: (err: any) => {
              console.log('UPLOAD LOGO ERROR ', err);
              this.loading = false;
              this.showToast(
                this.langService.isArabic()
                  ? 'تم التسجيل بنجاح لكن فشل رفع الصورة'
                  : 'Registered but logo upload failed',
                'error'
              );
              setTimeout(() => this.router.navigate(['/login']), 1500);
            }
          });
        } else {
          
          this.loading = false;
          this.showToast(
            this.langService.isArabic() ? 'تم التسجيل بنجاح ✅' : 'Registered successfully ✅',
            'success'
          );
          setTimeout(() => this.router.navigate(['/login']), 1500);
        }
      },

      error: (err: any) => {
        this.loading = false;

        let message = err.error?.message;

        if (!message && err.error?.errors) {
          const firstKey = Object.keys(err.error.errors)[0];
          message = err.error.errors[firstKey][0];
        }

        if (!message) {
          message = this.langService.isArabic() ? 'فشل في التسجيل ❌' : 'Registration failed';
        }

        this.showToast(message, 'error');
      }
    });
  }
}