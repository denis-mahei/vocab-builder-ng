import { Component, input, output } from '@angular/core';
import { WordOwn } from '../../models';
import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';

@Component({
  imports: [CdkMenuTrigger, CdkMenu, CdkMenuItem],
  selector: 'app-words-table',
  styleUrl: './words-table.scss',
  templateUrl: './words-table.html',
})
export class WordsTable {
  readonly words = input.required<WordOwn[]>();
  readonly editWord = output<WordOwn>();
  readonly deleteWord = output<Pick<WordOwn, '_id' | 'en'>>();
}
