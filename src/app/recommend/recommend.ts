import { Component, inject, signal } from '@angular/core';
import { Statistics } from '../words/statistics';
import { Dashboard } from '../shared/dashboard/dashboard';
import { Categories } from '../words/categories';
import { wordsFiltersForm } from '../words/words-filters-form';
import { Words } from '../words/words';
import { Word, WordsParams } from '../models';
import {
  catchError,
  debounceTime,
  distinctUntilChanged,
  EMPTY,
  finalize,
  map,
  merge,
  startWith,
  Subject,
  switchMap,
  tap,
} from 'rxjs';
import { wordsParams } from '../words/words-params';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { WordsTable } from '../shared/words-table/words-table';
import { HttpErrorResponse } from '@angular/common/http';
import { Pagination } from '../shared/pagination/pagination';
import { Spinner } from '../shared/spinner/spinner';

@Component({
  imports: [Dashboard, WordsTable, Pagination, Spinner],
  selector: 'app-recommend',
  styleUrl: './recommend.scss',
  templateUrl: './recommend.html',
})
export class Recommend {
  private readonly reload$ = new Subject<void>();
  protected readonly statisticsService = inject(Statistics);
  protected readonly categoriesService = inject(Categories);
  private readonly wordsService = inject(Words);
  protected readonly searchWords = wordsFiltersForm();
  readonly words = signal<Word[]>([]);
  readonly totalPages = signal<number>(1);
  readonly pageNumber = signal<number>(1);
  readonly error = signal<string | null>(null);
  readonly isLoading = signal(true);

  addWord(id: string) {
    this.wordsService.addToDictionary(id).subscribe({
      next: () => {
        this.statisticsService.refresh();
      },
      error: (err) => {
        if (err instanceof HttpErrorResponse) {
          if (err.status === 409) {
            console.log('Such a word exists');
          }
        }
      },
    });
  }

  onPageChange(page: number) {
    this.pageNumber.set(page);
    this.reload$.next();
  }

  constructor() {
    this.statisticsService.refresh();

    const filters$ = this.searchWords.valueChanges.pipe(
      debounceTime(200),
      distinctUntilChanged((prev, curr) => {
        return (
          prev.term?.trim() === curr.term?.trim() &&
          prev.category === curr.category &&
          prev.isIrregular === curr.isIrregular
        );
      }),
      tap(() => this.pageNumber.set(1)),
    );

    const refreshed$ = this.reload$.pipe(
      map(() => this.searchWords.getRawValue()),
    );

    merge(filters$, refreshed$)
      .pipe(
        startWith(this.searchWords.getRawValue()),
        tap(() => this.error.set(null)),
        map((filters): WordsParams => wordsParams(filters, this.pageNumber())),
        switchMap((params) =>
          this.wordsService.fetchAllWords(params).pipe(
            catchError(() => {
              this.error.set('Oops, something went wrong');
              return EMPTY;
            }),
            finalize(() => this.isLoading.set(false)),
          ),
        ),
        takeUntilDestroyed(),
      )
      .subscribe(({ results, totalPages }) => {
        this.words.set(results);
        this.totalPages.set(totalPages);
      });
  }
}
