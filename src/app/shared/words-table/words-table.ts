import { Component, input, output } from '@angular/core';
import { Word } from '../../models';
import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';

@Component({
  imports: [CdkMenuTrigger, CdkMenu, CdkMenuItem],
  selector: 'app-words-table',
  styleUrl: './words-table.scss',
  templateUrl: './words-table.html',
})
export class WordsTable {
  readonly words = input.required<Word[]>();
  readonly editWord = output<Word>();
  readonly deleteWord = output<Pick<Word, '_id' | 'en'>>();
}
