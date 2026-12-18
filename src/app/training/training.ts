import { Component, inject, signal, computed } from '@angular/core';
import { Task } from '../models';
import { Words } from '../words/words';
import { _IdGenerator } from '@angular/cdk/a11y';
import { TitleCasePipe } from '@angular/common';
import { ProgressBar } from '../shared/progress-bar/progress-bar';

@Component({
  imports: [TitleCasePipe, ProgressBar],
  selector: 'app-training',
  styleUrl: './training.scss',
  templateUrl: './training.html',
})
export class Training {
  private readonly wordsService = inject(Words);
  protected readonly labelId = inject(_IdGenerator).getId('word-');
  protected readonly tasks = signal<Task[]>([]);
  protected readonly currIdx = signal(0);
  protected readonly currTask = computed(() => this.tasks()[this.currIdx()]);
  protected readonly percentage = computed(
    () => ((this.tasks().length - this.currIdx()) / this.tasks().length) * 100,
  );

  constructor() {
    this.wordsService.fetchTasks().subscribe({
      next: (data) => this.tasks.set(data),
    });
  }

  protected nextTask() {
    this.currIdx.update((value) => value + 1);
  }
}
