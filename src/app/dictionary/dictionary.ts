import { Component, inject, signal } from '@angular/core';
import { Words } from '../words/words';
import { WordOwn, WordsParams } from '../models';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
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
import { WordsTable } from '../shared/words-table/words-table';
import { Dashboard } from '../shared/dashboard/dashboard';
import { Dialog } from '@angular/cdk/dialog';
import { AddWordModal } from './add-word-modal/add-word-modal';
import { Pagination } from '../shared/pagination/pagination';
import { EditWordModal } from './edit-word-modal/edit-word-modal';
import { ConfirmDialog } from '../shared/confirm-dialog/confirm-dialog';
import { wordsParams } from '../words/words-params';
import { Statistics } from '../words/statistics';
import { wordsFiltersForm } from '../words/words-filters-form';
import { Categories } from '../words/categories';
import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { ProgressBar } from '../shared/progress-bar/progress-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { Spinner } from '../shared/spinner/spinner';
import { HttpErrorResponse } from '@angular/common/http';
import { Notifications } from '../shared/toast/notifications';
import { ErrorState } from '../shared/error-state/error-state';

@Component({
  imports: [
    WordsTable,
    Dashboard,
    Pagination,
    CdkMenu,
    CdkMenuItem,
    CdkMenuTrigger,
    CdkMenu,
    CdkMenuItem,
    ProgressBar,
    Spinner,
    ErrorState,
  ],
  selector: 'app-dictionary',
  styleUrl: './dictionary.scss',
  templateUrl: './dictionary.html',
})
export class Dictionary {
  protected readonly reload$ = new Subject<void>();
  private readonly wordsService = inject(Words);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly router = inject(Router);
  protected readonly statisticsService = inject(Statistics);
  protected readonly categoriesService = inject(Categories);
  private readonly notify = inject(Notifications);
  protected readonly searchWords = wordsFiltersForm();
  private readonly dialog = inject(Dialog);
  protected readonly words = signal<WordOwn[]>([]);
  protected readonly totalPages = signal<number>(1);
  protected readonly pageNumber = signal<number>(1);
  protected readonly isLoading = signal(true);
  protected readonly error = signal<string | null>(null);

  protected onPageChange(page: number) {
    this.pageNumber.set(page);
    this.reload$.next();
  }
  protected onWordDelete({ _id, en }: Pick<WordOwn, '_id' | 'en'>) {
    const dialogRef = this.dialog.open(ConfirmDialog, {
      ariaLabelledBy: 'confirm-delete-title',
      panelClass: 'modal-panel',
      data: { message: `Delete ${en} translation?` },
    });
    dialogRef.closed.subscribe((result) => {
      if (!result) return;
      this.wordsService.delete(_id).subscribe({
        next: () => {
          this.statisticsService.refresh();
          this.reload$.next();
        },
        error: (err) => {
          if (err instanceof HttpErrorResponse) {
            this.notify.showError(
              "Couldn't delete the word. Please try again.",
            );
          }
        },
      });
    });
  }
  protected onWordEdit(word: WordOwn) {
    const dialogRef = this.dialog.open(EditWordModal, {
      ariaLabelledBy: 'edit-word-dialog-title',
      panelClass: 'modal-panel',
      data: { word },
    });
    dialogRef.closed.subscribe((result) => {
      if (!result) return;
      this.reload$.next();
    });
  }

  protected addWordDialog(): void {
    const dialogRef = this.dialog.open(AddWordModal, {
      panelClass: 'modal-panel',
      ariaLabelledBy: 'add-word-dialog-title',
      data: {
        categories: this.categoriesService.categories(),
      },
    });
    dialogRef.closed.subscribe((result) => {
      if (!result) return;
      this.statisticsService.refresh();
      this.reload$.next();
    });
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
        map((filters): WordsParams => wordsParams(filters, this.pageNumber())),
        tap(() => {
          this.isLoading.set(true);
          this.error.set(null);
        }),
        switchMap((params) =>
          this.wordsService.fetchOwnWords(params).pipe(
            catchError(() => {
              this.error.set("Couldn't load your words");
              return EMPTY;
            }),
            finalize(() => {
              this.isLoading.set(false);
            }),
          ),
        ),
        takeUntilDestroyed(),
      )
      .subscribe(({ results, totalPages }) => {
        if (this.pageNumber() > 1 && !results.length) {
          this.onPageChange(this.pageNumber() - 1);
          return;
        }
        this.words.set(results);
        this.totalPages.set(totalPages);
      });
    const addWordOpen = this.activatedRoute.snapshot.queryParamMap.get('open');
    if (addWordOpen === 'add-word') {
      this.router.navigate(['/dictionary'], {
        queryParams: {
          open: null,
        },
        replaceUrl: true,
      });
      this.addWordDialog();
    }
  }
}
