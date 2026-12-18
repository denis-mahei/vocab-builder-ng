import { Component, computed, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-progress-bar',
  styleUrl: './progress-bar.scss',
  templateUrl: './progress-bar.html',
})
export class ProgressBar {
  readonly progress = input.required<number>();
  readonly weight = input<number>(9);
  readonly radius = computed(() => 50 - this.weight() / 2);
  readonly circumference = computed(() => 2 * Math.PI * this.radius());
  protected readonly stroke = computed(
    () => (this.circumference() * this.progress()) / 100,
  );
}
