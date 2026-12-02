import { WordsFilters, WordsParams } from '../models';

export function wordsParams(params: WordsFilters, page = 1, limit = 7): WordsParams {
  const query = params.term?.trim();
  return {
    page,
    limit,
    ...(query ? { keyword: query } : {}),
    ...(params.category ? { category: params.category } : {}),
    ...(params.category === 'verb' ? { isIrregular: params.isIrregular } : {}),
  };
}
