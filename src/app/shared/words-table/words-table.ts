import { Component, input, signal, TemplateRef } from '@angular/core';
import { Word } from '../../models';
import { NgTemplateOutlet, TitleCasePipe } from '@angular/common';

@Component({
  imports: [NgTemplateOutlet, TitleCasePipe],
  selector: 'app-words-table',
  styleUrl: './words-table.scss',
  templateUrl: './words-table.html',
})
export class WordsTable {
  readonly words = input.required<Word[]>();
  readonly actions = input<TemplateRef<{ $implicit: Word }>>();
  readonly progress = input<TemplateRef<{ $implicit: Word }>>();
  readonly hideCategoryMobile = input<boolean>(true);
}
