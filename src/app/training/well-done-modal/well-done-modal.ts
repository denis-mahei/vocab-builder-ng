import { Component, inject } from '@angular/core';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { ModalLayout } from '../../shared/modal-layout/modal-layout';
import { AnswerResponse } from '../../models';

@Component({
  imports: [ModalLayout],
  selector: 'app-well-done-modal',
  styleUrl: './well-done-modal.scss',
  templateUrl: './well-done-modal.html',
})
export class WellDoneModal {
  protected readonly dialogRef = inject(DialogRef);
  protected readonly data = inject<AnswerResponse[]>(DIALOG_DATA);
  protected readonly correct = this.data.filter((d) => d.isDone);
  protected readonly mistakes = this.data.filter((d) => !d.isDone);
}
