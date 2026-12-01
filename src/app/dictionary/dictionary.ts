import { Component, inject, signal } from '@angular/core';
import { Words } from './words';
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
import { FormControl, FormGroup } from '@angular/forms';
import { Dashboard } from '../shared/dashboard/dashboard';
import { Dialog } from '@angular/cdk/dialog';
import { AddWordModal } from './add-word-modal/add-word-modal';
import { Pagination } from '../shared/pagination/pagination';
import { EditWordModal } from './edit-word-modal/edit-word-modal';
import { ConfirmDialog } from '../shared/confirm-dialog/confirm-dialog';

@Component({
  imports: [WordsTable, Dashboard, Pagination],
  selector: 'app-dictionary',
  styleUrl: './dictionary.scss',
  templateUrl: './dictionary.html',
})
export class Dictionary {
  private readonly reload$ = new Subject<void>();
  private readonly wordsService = inject(Words);
  private readonly dialog = inject(Dialog);
  readonly words = signal<WordOwn[]>([]);
  readonly categories = signal<string[]>([]);
  readonly toStudy = signal<number | null>(null);
  readonly totalPages = signal<number>(1);
  readonly pageNumber = signal<number>(1);

  isLoading = signal(true);
  error = signal<string | null>(null);

  readonly searchWords = new FormGroup({
    term: new FormControl('', { nonNullable: true }),
    category: new FormControl('', { nonNullable: true }),
    isIrregular: new FormControl(false, { nonNullable: true }),
  });

  onPageChange(page: number) {
    this.pageNumber.set(page);
    this.reload$.next();
  }
  onWordDelete({ _id, en }: Pick<WordOwn, '_id' | 'en'>) {
    const dialogRef = this.dialog.open(ConfirmDialog, {
      ariaLabelledBy: 'confirm-delete-title',
      panelClass: 'modal-panel',
      data: { message: `Delete ${en} word?` },
    });
    dialogRef.closed.subscribe((result) => {
      if (!result) return;
      this.wordsService.delete(_id).subscribe({
        next: () => {
          this.loadStatistics();
          this.reload$.next();
        },
      });
    });
  }
  onWordEdit(word: WordOwn) {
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
  loadStatistics() {
    this.wordsService.fetchStatistics().subscribe({
      next: (total) => this.toStudy.set(total.totalCount),
    });
  }

  addWordDialog(): void {
    const dialogRef = this.dialog.open(AddWordModal, {
      panelClass: 'modal-panel',
      ariaLabelledBy: 'add-word-dialog-title',
      data: {
        categories: this.categories(),
      },
    });
    dialogRef.closed.subscribe((result) => {
      if (!result) return;
      this.loadStatistics();
      this.reload$.next();
    });
  }

  private buildParams(params: {
    term?: string;
    category?: string;
    isIrregular?: boolean;
  }): WordsParams {
    const query = params.term?.trim();
    return {
      page: this.pageNumber(),
      limit: 7,
      ...(query ? { keyword: query } : {}),
      ...(params.category ? { category: params.category } : {}),
      ...(params.category === 'verb'
        ? { isIrregular: params.isIrregular }
        : {}),
    };
  }

  constructor() {
    this.loadStatistics();

    this.wordsService.fetchCategories().subscribe({
      next: (category) => this.categories.set(category),
      error: () => this.error.set('Oops, something went wrong'),
    });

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
        map((filters): WordsParams => this.buildParams(filters)),
        tap(() => this.error.set(null)),
        switchMap((params) =>
          this.wordsService.fetchOwnWords(params).pipe(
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
