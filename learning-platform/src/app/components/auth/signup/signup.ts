import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.scss'
})
export class SignupComponent {
  signupData = {
    username: '',
    email: '',
    password: '',
    agreeToTerms: false
  };
  
  isLoading = false;
  errorMessage = '';
  showPassword = false;
  
  // Validation properties
  fieldErrors = {
    username: '',
    email: '',
    password: '',
    agreeToTerms: ''
  };
  
  // Track if fields have been touched
  fieldTouched = {
    username: false,
    email: false,
    password: false,
    agreeToTerms: false
  };

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    if (!this.signupData.agreeToTerms) {
      this.errorMessage = 'Please agree to the terms and conditions';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.authService.signup(this.signupData).subscribe({
      next: (success: boolean) => {
        this.isLoading = false;
        if (success) {
          this.router.navigate(['/dashboard']);
        } else {
          this.errorMessage = 'Registration failed. Please try again.';
        }
      },
      error: (error: any) => {
        this.isLoading = false;
        this.errorMessage = 'An error occurred during registration';
        console.error('Signup error:', error);
      }
    });
  }

  goToLogin(): void {
    this.router.navigate(['/login']);
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  // Validation methods
  validateUsername(): boolean {
    const username = this.signupData.username.trim();
    if (!username) {
      if (this.fieldTouched.username) {
        this.fieldErrors.username = 'Username is required';
      }
      return false;
    }
    if (username.length < 3) {
      this.fieldErrors.username = 'Username must be at least 3 characters';
      return false;
    }
    if (username.length > 20) {
      this.fieldErrors.username = 'Username must be less than 20 characters';
      return false;
    }
    if (!/^[a-zA-Z0-9_]+$/.test(username)) {
      this.fieldErrors.username = 'Username can only contain letters, numbers, and underscores';
      return false;
    }
    if (this.authService.isUsernameTaken(username)) {
      this.fieldErrors.username = 'Username is already taken';
      return false;
    }
    this.fieldErrors.username = '';
    return true;
  }

  validateEmail(): boolean {
    const email = this.signupData.email.trim();
    if (!email) {
      if (this.fieldTouched.email) {
        this.fieldErrors.email = 'Email is required';
      }
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      this.fieldErrors.email = 'Please enter a valid email address';
      return false;
    }
    if (this.authService.isEmailTaken(email)) {
      this.fieldErrors.email = 'Email is already registered';
      return false;
    }
    this.fieldErrors.email = '';
    return true;
  }

  validatePassword(): boolean {
    const password = this.signupData.password;
    if (!password) {
      if (this.fieldTouched.password) {
        this.fieldErrors.password = 'Password is required';
      }
      return false;
    }
    if (password.length < 8) {
      this.fieldErrors.password = 'Password must be at least 8 characters';
      return false;
    }
    if (password.length > 50) {
      this.fieldErrors.password = 'Password must be less than 50 characters';
      return false;
    }
    if (!/(?=.*[a-z])/.test(password)) {
      this.fieldErrors.password = 'Password must contain at least one lowercase letter';
      return false;
    }
    if (!/(?=.*[A-Z])/.test(password)) {
      this.fieldErrors.password = 'Password must contain at least one uppercase letter';
      return false;
    }
    if (!/(?=.*\d)/.test(password)) {
      this.fieldErrors.password = 'Password must contain at least one number';
      return false;
    }
    this.fieldErrors.password = '';
    return true;
  }

  validateTerms(): boolean {
    if (!this.signupData.agreeToTerms) {
      if (this.fieldTouched.agreeToTerms) {
        this.fieldErrors.agreeToTerms = 'You must agree to the terms and conditions';
      }
      return false;
    }
    this.fieldErrors.agreeToTerms = '';
    return true;
  }

  isFormValid(): boolean {
    return this.validateUsername() && 
           this.validateEmail() && 
           this.validatePassword() && 
           this.validateTerms();
  }

  clearFieldError(field: string): void {
    this.fieldErrors[field as keyof typeof this.fieldErrors] = '';
  }
}
