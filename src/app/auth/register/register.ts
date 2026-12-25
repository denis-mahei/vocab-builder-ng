import { Component, inject, signal } from '@angular/core';
import { Auth } from '../auth';
import { Router, RouterLink } from '@angular/router';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { Notifications } from '../../shared/toast/notifications';
import { finalize } from 'rxjs';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-register',
  styleUrl: './register.scss',
  templateUrl: './register.html',
})
export class Register {
  protected readonly auth = inject(Auth);
  private readonly router = inject(Router);
  private readonly notify = inject(Notifications);
  protected readonly isPasswordVisible = signal(false);
  protected readonly isPending = signal<boolean>(false);
  protected readonly registerForm = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)],
    }),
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

  get name() {
    return this.registerForm.controls.name;
  }

  get nameError() {
    return this.name.invalid && (this.name.touched || this.name.dirty);
  }

  get email() {
    return this.registerForm.controls.email;
  }

  get emailError() {
    return this.email.invalid && (this.email.dirty || this.email.touched);
  }

  get password() {
    return this.registerForm.controls.password;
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
      .signUp(this.registerForm.getRawValue())
      .pipe(finalize(() => this.isPending.set(false)))
      .subscribe({
        next: () => this.router.navigate(['/dictionary']),
        error: (error) => {
          if (error instanceof HttpErrorResponse) {
            if (error.status === 409) {
              this.notify.showError(
                `Email: ${this.registerForm.controls.email.value} already exists`,
              );
            } else {
              this.notify.showError(
                'Oops. Something went wrong! Please try again later.',
              );
            }
          }
        },
      });
  }
}
