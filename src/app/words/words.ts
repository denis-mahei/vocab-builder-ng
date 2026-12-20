import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import {
  Answer,
  AnswerResponse,
  Task,
  TaskResponse,
  Word,
  WordOwn,
  WordRequest,
  WordsParams,
  WordsResponse,
  WordStatisticsResponse,
} from '../models';
import { map, Observable } from 'rxjs';

@Service()
export class Words {
  private http = inject(HttpClient);

  fetchOwnWords(params: WordsParams): Observable<WordsResponse<WordOwn>> {
    return this.http.get<WordsResponse<WordOwn>>(
      environment.apiUrl + '/words/own',
      {
        params,
      },
    );
  }

  fetchAllWords(params: WordsParams): Observable<WordsResponse<Word>> {
    return this.http.get<WordsResponse<Word>>(
      environment.apiUrl + '/words/all',
      {
        params,
      },
    );
  }

  fetchCategories(): Observable<string[]> {
    return this.http.get<string[]>(environment.apiUrl + '/words/categories');
  }

  fetchStatistics(): Observable<WordStatisticsResponse> {
    return this.http.get<WordStatisticsResponse>(
      environment.apiUrl + '/words/statistics',
    );
  }

  fetchTasks(): Observable<Task[]> {
    return this.http
      .get<TaskResponse>(environment.apiUrl + '/words/tasks')
      .pipe(map(({ tasks }) => tasks));
  }

  createWord(word: WordRequest): Observable<WordOwn> {
    return this.http.post<WordOwn>(environment.apiUrl + '/words/create', word);
  }

  edit(id: string, body: WordRequest): Observable<WordOwn> {
    return this.http.patch<WordOwn>(
      environment.apiUrl + '/words/edit/' + id,
      body,
    );
  }
  delete(id: string) {
    return this.http.delete(environment.apiUrl + '/words/delete/' + id);
  }
  addToDictionary(id: string): Observable<WordOwn> {
    return this.http.post<WordOwn>(
      environment.apiUrl + '/words/add/' + id,
      null,
    );
  }
  sendAnswers(body: Answer[]): Observable<AnswerResponse[]> {
    return this.http.post<AnswerResponse[]>(
      environment.apiUrl + '/words/answers',
      body,
    );
  }
}
