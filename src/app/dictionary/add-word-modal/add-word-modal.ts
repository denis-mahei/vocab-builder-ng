import { Component, inject, signal } from '@angular/core';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CategoryPicker } from '../../shared/category-picker/category-picker';
import { WordFields } from '../../shared/word-fields/word-fields';
import { Words } from '../../words/words';
import { WordOwn, WordRequest } from '../../models';
import { HttpErrorResponse } from '@angular/common/http';
import { finalize } from 'rxjs';
import { ModalLayout } from '../../shared/modal-layout/modal-layout';

@Component({
  imports: [ReactiveFormsModule, CategoryPicker, WordFields, ModalLayout],
  selector: 'app-add-word-modal',
  styleUrl: './add-word-modal.scss',
  templateUrl: './add-word-modal.html',
})
export class AddWordModal {
  private readonly wordService = inject(Words);
  private readonly dialogRef = inject<DialogRef<WordOwn>>(DialogRef);
  private readonly data = inject(DIALOG_DATA);
  protected readonly error = signal<string | null>(null);
  protected readonly isPending = signal<boolean>(false);
  protected readonly form = new FormGroup({
    category: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    isIrregular: new FormControl(false, { nonNullable: true }),
    ua: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.pattern(/^(?![A-Za-z])[А-ЯІЄЇҐґа-яієїʼ\s]+$/u),
      ],
    }),
    en: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.pattern(/^\b[A-Za-z'-]+(?:\s+[A-Za-z'-]+)*$/),
      ],
    }),
  });

  protected closeModal(): void {
    this.dialogRef.close();
  }

  private addWord(word: WordRequest) {
    this.error.set(null);
    this.isPending.set(true);
    this.wordService
      .createWord(word)
      .pipe(finalize(() => this.isPending.set(false)))
      .subscribe({
        next: (created) => this.dialogRef.close(created),
        error: (err) => {
          if (err instanceof HttpErrorResponse) {
            if (err.status === 409) {
              this.error.set(
                err.error.message ?? 'Such a word has already exists!',
              );
            } else {
              this.error.set('Oops, something went wrong.');
            }
          }
        },
      });
  }

  protected onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { isIrregular, ua, en, category } = this.form.getRawValue();
    this.addWord({
      en: en.trim(),
      ua: ua.trim(),
      category,
      ...(category === 'verb' ? { isIrregular } : {}),
    });
  }

  get showHint(): boolean {
    return (
      this.form.controls['isIrregular'].value &&
      this.form.controls['category'].value === 'verb'
    );
  }
}
