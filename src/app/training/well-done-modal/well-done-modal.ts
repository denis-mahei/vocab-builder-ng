import { Component, inject } from '@angular/core';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { JsonPipe } from '@angular/common';
import { ModalLayout } from '../../shared/modal-layout/modal-layout';
import { AnswerResponse } from '../../models';

@Component({
  imports: [JsonPipe, ModalLayout],
  selector: 'app-well-done-modal',
  styleUrl: './well-done-modal.scss',
  templateUrl: './well-done-modal.html',
})
export class WellDoneModal {
  protected dialogRef = inject(DialogRef);
  protected data = inject<AnswerResponse[]>(DIALOG_DATA);
}
