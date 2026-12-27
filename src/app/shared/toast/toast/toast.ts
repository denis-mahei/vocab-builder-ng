import { Component, inject } from '@angular/core';
import { Notifications } from '../notifications';

@Component({
  imports: [],
  selector: 'app-toast',
  styleUrl: './toast.scss',
  templateUrl: './toast.html',
})
export class Toast {
  protected readonly notify = inject(Notifications)
}
