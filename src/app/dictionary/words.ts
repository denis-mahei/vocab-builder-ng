import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import {
  Word,
  WordRequest,
  WordsParams,
  WordsResponse,
  WordStatisticsResponse,
} from '../models';
import { Observable } from 'rxjs';

@Service()
export class Words {
  private http = inject(HttpClient);

  fetchOwnWords(params: WordsParams): Observable<WordsResponse> {
    return this.http.get<WordsResponse>(environment.apiUrl + '/words/own', {
      params,
    });
  }

  fetchCategories(): Observable<string[]> {
    return this.http.get<string[]>(environment.apiUrl + '/words/categories');
  }

  fetchStatistics(): Observable<WordStatisticsResponse> {
    return this.http.get<WordStatisticsResponse>(
      environment.apiUrl + '/words/statistics',
    );
  }

  createWord(word: WordRequest): Observable<Word> {
    return this.http.post<Word>(environment.apiUrl + '/words/create', word);
  }

  edit(id: string, body: Word): Observable<Word> {
    return this.http.patch<Word>(
      environment.apiUrl + '/words/edit/' + id,
      body,
    );
  }
  delete(id: string) {
    return this.http.delete(environment.apiUrl + '/words/delete/' + id);
  }
}
