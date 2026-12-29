import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-error-state',
  styleUrl: './error-state.scss',
  templateUrl: './error-state.html',
})
export class ErrorState {
  readonly errorMessage = input.required<string | null>();
  readonly retry = output<void>();
}
