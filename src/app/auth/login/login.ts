import { Component, inject, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Auth } from '../auth';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  protected readonly auth = inject(Auth);
  private readonly router = inject(Router);
  protected readonly isPasswordVisible = signal(false);
  protected readonly loginForm = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.pattern(/^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/),
      ],
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.pattern(/^(?=.*[a-zA-Z]{6})(?=.*\d)[a-zA-Z\d]{7}$/),
      ],
    }),
  });


  protected togglePasswordVisible() {
    this.isPasswordVisible.update((v) => !v);
  }

  get email() {
    return this.loginForm.controls.email;
  }
  get emailError() {
    return this.email.invalid && (this.email.dirty || this.email.touched);
  }

  get password() {
    return this.loginForm.controls.password;
  }

  get passwordError() {
    return (
      this.password.invalid && (this.password.dirty || this.password.touched)
    );
  }

  protected onSubmit() {
    this.auth.signIn(this.loginForm.getRawValue()).subscribe({
      next: () => this.router.navigate(['/dictionary']),
    });
  }
}
