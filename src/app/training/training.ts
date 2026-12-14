import { Component, inject, signal, computed } from '@angular/core';
import { Task } from '../models';
import { Words } from '../words/words';

@Component({
  imports: [],
  selector: 'app-training',
  styleUrl: './training.scss',
  templateUrl: './training.html',
})
export class Training {
  private readonly wordsService = inject(Words);
  protected readonly tasks = signal<Task[]>([]);
  protected readonly currIdx = signal(0);
  protected readonly currTask = computed(() => this.tasks()[this.currIdx()]);

  constructor() {
    this.wordsService.fetchTasks().subscribe({
      next: (data) => this.tasks.set(data),
    });
  }

  protected nextTask() {
    this.currIdx.update((value) => value + 1);
  }
}
