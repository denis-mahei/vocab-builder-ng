import { Component, computed, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-pagination',
  styleUrl: './pagination.scss',
  templateUrl: './pagination.html',
})
export class Pagination {
  readonly pageChange = output<number>();
  readonly currPage = input.required<number>();
  protected readonly totalPages = input.required<number>();
  protected readonly start = computed(() => Math.max(this.currPage() - 1, 1));
  protected readonly end = computed(() =>
    Math.min(this.currPage() + 1, this.totalPages()),
  );
  readonly pages = computed(() =>
    Array.from(
      { length: this.end() - this.start() + 1 },
      (_, i) => this.start() + i,
    ),
  );
}
