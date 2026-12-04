import { Component, input } from '@angular/core';
import { Word } from '../../models';
import { TitleCasePipe } from '@angular/common';

@Component({
  imports: [TitleCasePipe],
  selector: 'app-recommend-table',
  styleUrl: './recommend-table.scss',
  templateUrl: './recommend-table.html',
})
export class RecommendTable {
  readonly words = input.required<Word[]>();
}
