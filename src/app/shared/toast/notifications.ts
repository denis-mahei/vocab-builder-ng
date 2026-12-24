import { Service, signal } from '@angular/core';

@Service()
export class Notifications {
  private readonly _message = signal<string | null>(null);
  readonly message = this._message.asReadonly();
  private timerId?: ReturnType<typeof setTimeout>;

  clearError() {
    this._message.set(null);
  }

  showError(msg: string) {
    clearTimeout(this.timerId);
    this._message.set(msg);
    this.timerId = setTimeout(() => {
      this.clearError();
    }, 5000);
  }
}
