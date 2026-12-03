import { Component, inject } from '@angular/core';
import { Statistics } from '../words/statistics';
import { Dashboard } from '../shared/dashboard/dashboard';
import { Categories } from '../words/categories';
import { wordsFiltersForm } from '../words/words-filters-form';

@Component({
  imports: [Dashboard],
  selector: 'app-recommend',
  styleUrl: './recommend.scss',
  templateUrl: './recommend.html',
})
export class Recommend {
  protected readonly statisticsService = inject(Statistics);
  protected readonly categoriesService = inject(Categories);
  protected readonly searchWords = wordsFiltersForm();

  constructor() {
    this.statisticsService.refresh();
  }
}
