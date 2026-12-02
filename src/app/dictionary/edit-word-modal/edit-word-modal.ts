import { Component, inject, signal } from '@angular/core';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { ModalLayout } from '../../shared/modal-layout/modal-layout';
import { WordFields } from '../../shared/word-fields/word-fields';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Words } from '../../words/words';
import { WordOwn, WordRequest } from '../../models';
import { finalize } from 'rxjs';

@Component({
  imports: [ModalLayout, WordFields, ReactiveFormsModule],
  selector: 'app-edit-word-modal',
  styleUrl: './edit-word-modal.scss',
  templateUrl: './edit-word-modal.html',
})
export class EditWordModal {
  private readonly wordService = inject(Words);
  readonly dialogRef = inject(DialogRef);
  readonly data = inject(DIALOG_DATA);
  protected readonly isPending = signal(false);
  readonly fields = new FormGroup({
    en: new FormControl(this.data.word.en, {
      nonNullable: true,
    }),
    ua: new FormControl(this.data.word.ua, {
      nonNullable: true,
    }),
  });

  closeModal() {
    this.dialogRef.close();
  }

  editField(id: string, data: WordRequest) {
    this.isPending.set(true);
    this.wordService
      .edit(id, data)
      .pipe(
        finalize(() => {
          this.isPending.set(false);
        }),
      )
      .subscribe({
        next: (value) => this.dialogRef.close(value),
      });
  }
  onSubmit() {
    if (this.fields.invalid) {
      this.fields.markAllAsTouched();
      return;
    }
    const { category, isIrregular } = this.data.word;
    const { en, ua } = this.fields.getRawValue();
    this.editField(this.data.word._id, {
      ua,
      en,
      category,
      ...(category === 'verb' ? { isIrregular } : {}),
    });
  }
}
