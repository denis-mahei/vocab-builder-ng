import { Component, inject, signal } from '@angular/core';
import { Statistics } from '../words/statistics';
import { Dashboard } from '../shared/dashboard/dashboard';
import { Categories } from '../words/categories';
import { wordsFiltersForm } from '../words/words-filters-form';
import { Words } from '../words/words';
import { Word, WordOwn, WordsParams } from '../models';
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
import { Notifications } from '../shared/toast/notifications';
import { ErrorState } from '../shared/error-state/error-state';

@Component({
  imports: [Dashboard, WordsTable, Pagination, Spinner, ErrorState],
  selector: 'app-recommend',
  styleUrl: './recommend.scss',
  templateUrl: './recommend.html',
})
export class Recommend {
  protected readonly reload$ = new Subject<void>();
  protected readonly statisticsService = inject(Statistics);
  protected readonly categoriesService = inject(Categories);
  private readonly wordsService = inject(Words);
  private readonly notify = inject(Notifications);
  protected readonly searchWords = wordsFiltersForm();
  protected readonly words = signal<Word[]>([]);
  protected readonly totalPages = signal<number>(1);
  protected readonly pageNumber = signal<number>(1);
  protected readonly isLoading = signal(true);
  protected readonly error = signal<string | null>(null);

  protected addWord({ _id, en }: Pick<WordOwn, '_id' | 'en'>) {
    this.wordsService.addToDictionary(_id).subscribe({
      next: () => {
        this.statisticsService.refresh();
        this.notify.showSuccess(`Word ${en} was added`);
      },
      error: (err) => {
        if (err instanceof HttpErrorResponse) {
          if (err.status === 409) {
            this.notify.showError(`"${en}" is already in your dictionary`);
          } else {
            this.notify.showError("Couldn't load your words");
          }
        }
      },
    });
  }

  protected onPageChange(page: number) {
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
        tap(() => {
          this.isLoading.set(true);
          this.error.set(null);
        }),
        map((filters): WordsParams => wordsParams(filters, this.pageNumber())),
        switchMap((params) =>
          this.wordsService.fetchAllWords(params).pipe(
            catchError(() => {
              this.error.set('Error while fetching words');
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
