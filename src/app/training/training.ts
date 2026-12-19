import { Component, inject, signal, computed } from '@angular/core';
import { Answer, Task } from '../models';
import { Words } from '../words/words';
import { _IdGenerator } from '@angular/cdk/a11y';
import { TitleCasePipe } from '@angular/common';
import { ProgressBar } from '../shared/progress-bar/progress-bar';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [TitleCasePipe, ProgressBar, ReactiveFormsModule],
  selector: 'app-training',
  styleUrl: './training.scss',
  templateUrl: './training.html',
})
export class Training {
  private readonly wordsService = inject(Words);
  protected readonly labelId = inject(_IdGenerator).getId('word-');
  protected readonly answers = signal<Answer[]>([]);
  protected readonly tasks = signal<Task[]>([]);
  protected readonly currIdx = signal(0);
  protected readonly currTask = computed(() => this.tasks()[this.currIdx()]);
  protected readonly percentage = computed((): number => {
    if (this.tasks().length === 0) return 0;
    return (this.answers().length / this.tasks().length) * 100;
  });
  protected readonly answer = new FormControl('', { nonNullable: true });

  constructor() {
    this.wordsService.fetchTasks().subscribe({
      next: (data) => this.tasks.set(data),
    });
  }

  protected nextTask() {
    const task = this.currTask();
    const translation = this.answer.value.trim();
    const newAnswer =
      task.task === 'en'
        ? {
            _id: task._id,
            ua: task.ua,
            en: translation,
            task: task.task,
          }
        : {
            _id: task._id,
            ua: translation,
            en: task.en,
            task: task.task,
          };
    if (translation) {
      this.answers.update((value) => [...value, newAnswer]);
    }
    this.currIdx.update((value) => value + 1);

    this.answer.reset();
  }
}
