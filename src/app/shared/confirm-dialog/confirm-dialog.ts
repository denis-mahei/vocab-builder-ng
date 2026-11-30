import { Component, inject } from '@angular/core';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { ModalLayout } from '../modal-layout/modal-layout';

@Component({
  imports: [ModalLayout],
  selector: 'app-confirm-dialog',
  styleUrl: './confirm-dialog.scss',
  templateUrl: './confirm-dialog.html',
})
export class ConfirmDialog {
  readonly data = inject<{ message: string }>(DIALOG_DATA);
  readonly dialogRef = inject(DialogRef);

  confirm() {
    this.dialogRef.close(true);
  }
  closeDialog() {
    this.dialogRef.close();
  }
}
