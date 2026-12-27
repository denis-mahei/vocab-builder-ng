import { Component, inject, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Auth } from '../auth';
import { Router, RouterLink } from '@angular/router';
import { Notifications } from '../../shared/toast/notifications';
import { HttpErrorResponse } from '@angular/common/http';
import { finalize } from 'rxjs';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  protected readonly auth = inject(Auth);
  private readonly router = inject(Router);
  private readonly notify = inject(Notifications);
  protected readonly isPasswordVisible = signal(false);
  protected readonly isPending = signal<boolean>(false);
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
    this.isPending.set(true);
    this.notify.clearError();
    this.auth
      .signIn(this.loginForm.getRawValue())
      .pipe(finalize(() => this.isPending.set(false)))
      .subscribe({
        next: () => this.router.navigate(['/dictionary']),
        error: (error) => {
          if (error instanceof HttpErrorResponse) {
            if (error.status === 401) {
              this.notify.showError('Email or password is incorrect');
            } else {
              this.notify.showError(
                'Oops! Something went wrong. Please try again later!',
              );
            }
          }
        },
      });
  }
}
