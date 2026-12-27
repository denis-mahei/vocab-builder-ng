import { Service, signal } from '@angular/core';

@Service()
export class Notifications {
  private readonly _message = signal<{
    msg: string;
    type: 'error' | 'success';
  } | null>(null);
  readonly message = this._message.asReadonly();
  private timerId?: ReturnType<typeof setTimeout>;

  hideToast() {
    this._message.set(null);
  }

  showError(msg: string) {
    clearTimeout(this.timerId);
    this._message.set({ msg, type: 'error' });
    this.timerId = setTimeout(() => {
      this.hideToast();
    }, 5000);
  }
  showSuccess(msg: string) {
    clearTimeout(this.timerId);
    this._message.set({ msg, type: 'success' });
    this.timerId = setTimeout(() => {
      this.hideToast();
    }, 5000);
  }
}
