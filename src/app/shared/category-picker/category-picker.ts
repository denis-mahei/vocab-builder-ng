import { Component, inject, input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TitleCasePipe } from '@angular/common';
import { _IdGenerator } from '@angular/cdk/a11y';

@Component({
  imports: [ReactiveFormsModule, TitleCasePipe],
  selector: 'app-category-picker',
  styleUrl: './category-picker.scss',
  templateUrl: './category-picker.html',
})
export class CategoryPicker {
  readonly categoryId = inject(_IdGenerator).getId('category-');
  readonly form = input.required<FormGroup>();
  readonly categories = input.required<string[]>();
  readonly direction = input<'row' | 'column'>('column');
  readonly variant = input<'default' | 'inverse'>('default');

  get isVerb(): boolean {
    return this.form().controls['category'].value === 'verb';
  }
  get categoryErr() {
    return (
      this.form().controls['category'].invalid &&
      (this.form().controls['category'].dirty ||
        this.form().controls['category'].touched)
    );
  }
}
