import { Component, computed, inject, signal } from '@angular/core';
import { Answer, Task } from '../models';
import { Words } from '../words/words';
import { _IdGenerator } from '@angular/cdk/a11y';
import { TitleCasePipe } from '@angular/common';
import { ProgressBar } from '../shared/progress-bar/progress-bar';
import {
  FormControl,
  ReactiveFormsModule,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { finalize } from 'rxjs';
import { Dialog } from '@angular/cdk/dialog';
import { WellDoneModal } from './well-done-modal/well-done-modal';
import { Router } from '@angular/router';
import { Spinner } from '../shared/spinner/spinner';
import { Notifications } from '../shared/toast/notifications';
import { EN_PATTERN, UA_PATTERN } from '../words/word-patterns';

@Component({
  imports: [TitleCasePipe, ProgressBar, ReactiveFormsModule, Spinner],
  selector: 'app-training',
  styleUrl: './training.scss',
  templateUrl: './training.html',
})
export class Training {
  private readonly wordsService = inject(Words);
  private readonly router = inject(Router);
  protected readonly labelId = inject(_IdGenerator).getId('word-');
  private readonly notify = inject(Notifications);
  protected readonly answers = signal<Answer[]>([]);
  protected readonly tasks = signal<Task[]>([]);
  protected readonly currIdx = signal(0);
  protected readonly currTask = computed(() => this.tasks()[this.currIdx()]);
  protected readonly percentage = computed((): number => {
    if (this.tasks().length === 0) return 0;
    return (this.answers().length / this.tasks().length) * 100;
  });
  protected readonly isPending = signal(false);
  protected readonly isLoading = signal(false);
  protected readonly error = signal<string | null>(null);
  private readonly dialog = inject(Dialog);
  private readonly wordPattern: ValidatorFn = (control) => {
    const regex = this.currTask()?.task === 'ua' ? UA_PATTERN : EN_PATTERN;
    return Validators.pattern(regex)(control);
  };
  protected readonly answer = new FormControl('', {
    nonNullable: true,
    validators: this.wordPattern,
  });

  constructor() {
    this.isLoading.set(true);
    this.wordsService
      .fetchTasks()
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (data) => this.tasks.set(data),
        error: () => {
          this.error.set("Couldn't load your training");
        },
      });
  }

  private buildAnswer(): Answer | null {
    const task = this.currTask();
    const translation = this.answer.value.trim();
    if (!translation) return null;
    return task.task === 'en'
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
  }

  private addCurrentAnswer() {
    const newAnswer = this.buildAnswer();
    if (newAnswer) {
      this.answers.update((value) => [...value, newAnswer]);
    }
  }

  protected toDictionary() {
    this.router.navigate(['/dictionary']);
  }

  protected save() {
    this.isPending.set(true);
    const newAnswer = this.buildAnswer();
    const arr = newAnswer ? [...this.answers(), newAnswer] : this.answers();
    this.wordsService
      .sendAnswers(arr)
      .pipe(finalize(() => this.isPending.set(false)))
      .subscribe({
        next: (data) => {
          const dialogRef = this.dialog.open(WellDoneModal, {
            panelClass: ['modal-panel', 'modal-panel--well-done'],
            data,
          });
          dialogRef.closed.subscribe(() => {
            this.toDictionary();
          });
        },
        error: () => this.notify.showError("Couldn't save your answers."),
      });
  }

  protected nextTask() {
    this.addCurrentAnswer();
    this.currIdx.update((value) => value + 1);
    this.answer.reset();
  }

  protected navigateToModal() {
    this.router.navigate(['/dictionary'], {
      queryParams: { open: 'add-word' },
    });
  }
}
