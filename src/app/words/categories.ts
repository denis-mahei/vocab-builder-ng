import { inject, Service, signal } from '@angular/core';
import { Words } from './words';

@Service()
export class Categories {
  private readonly wordsService = inject(Words);
  private readonly _categories = signal<string[]>([]);
  readonly categories = this._categories.asReadonly();

  loadCategories() {
    this.wordsService.fetchCategories().subscribe({
      next: (data) => this._categories.set(data),
    });
  }
  constructor() {
    this.loadCategories();
  }
}
