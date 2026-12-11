import { inject, Service, signal } from '@angular/core';
import { Words } from './words';

@Service()
export class Statistics {
  private readonly wordsService = inject(Words);
  private readonly _toStudy = signal<number | null>(null);
  readonly toStudy = this._toStudy.asReadonly();

  refresh() {
    this.wordsService.fetchStatistics().subscribe({
      next: (total) => this._toStudy.set(total.totalCount),
    });
  }
}
