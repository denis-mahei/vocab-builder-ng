import { Component, input, TemplateRef } from '@angular/core';
import { Word } from '../../models';
import { NgTemplateOutlet } from '@angular/common';
import { CapitalizePipe } from '../capitalize/capitalize-pipe';

@Component({
  imports: [NgTemplateOutlet, CapitalizePipe],
  selector: 'app-words-table',
  styleUrl: './words-table.scss',
  templateUrl: './words-table.html',
})
export class WordsTable {
  readonly words = input.required<Word[]>();
  readonly actions = input<TemplateRef<{ $implicit: Word }>>();
  readonly progress = input<TemplateRef<{ $implicit: Word }>>();
  readonly hideCategoryMobile = input<boolean>(true);
  readonly loadingTable = input<boolean>();
  readonly emptyTable = input<string>();
}
