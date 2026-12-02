import { FormControl, FormGroup } from '@angular/forms';

export function wordsFiltersForm()  {
  return new FormGroup({
    term: new FormControl('', {
      nonNullable: true,
    }),
    category: new FormControl('', { nonNullable: true }),
    isIrregular: new FormControl(false, { nonNullable: true }),
  });
}
