import { Component, inject } from '@angular/core';
import { DialogRef } from '@angular/cdk/dialog';

@Component({
  imports: [],
  selector: 'app-modal-layout',
  styleUrl: './modal-layout.scss',
  templateUrl: './modal-layout.html',
})
export class ModalLayout {
  readonly dialog = inject(DialogRef)

  closeModal(): void {
    this.dialog.close();
  }
}
