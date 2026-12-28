import { Service, signal } from '@angular/core';
import { ToastMessage } from '../../models';

@Service()
export class Notifications {
  private readonly _messages = signal<ToastMessage[]>([]);
  readonly messages = this._messages.asReadonly();
  private lastNumber = 0;

  hideToast(id: number) {
    this._messages.update((m) => m.filter((m) => m.id !== id));
  }

  private show({ msg, type }: Omit<ToastMessage, 'id'>): void {
    const id = this.lastNumber++;
    this._messages.update((m) => [...m, { id, msg, type }]);
    setTimeout(() => {
      this.hideToast(id);
    }, 5000);
  }

  showError(msg: string) {
    this.show({ msg, type: 'error' });
  }

  showSuccess(msg: string) {
    this.show({ msg, type: 'success' });
  }
}
