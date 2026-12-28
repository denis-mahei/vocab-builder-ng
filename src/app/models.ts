export interface User {
  _id: string;
  name: string;
  email: string;
}

export interface SignUpRequest {
  name: string;
  email: string;
  password: string;
}

export interface SignInRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  email: string;
  name: string;
  token: string;
}

export interface CurrentResponse extends AuthResponse {
  _id: string;
}

export interface WordRequest {
  en: string;
  ua: string;
  category: string;
  isIrregular?: boolean;
}

export interface Word extends WordRequest {
  _id: string;
}

export interface WordOwn extends Word {
  owner: string;
  progress: number;
}

export interface WordsResponse<T> {
  results: T[];
  totalPages: number;
  page: number;
  perPage: number;
}

export type WordsParams = {
  keyword?: string;
  page: number;
  category?: string;
  isIrregular?: boolean;
  limit: number;
};

export interface WordsFilters {
  term?: string;
  category?: string;
  isIrregular?: boolean;
}

export interface WordStatisticsResponse {
  totalCount: number;
}

export type Task =
  | {
      _id: string;
      en: string;
      task: 'ua';
    }
  | {
      _id: string;
      ua: string;
      task: 'en';
    };
export interface TaskResponse {
  tasks: Task[];
}

export interface Answer {
  _id: string;
  en: string;
  ua: string;
  task: "ua" | "en";
}

export interface AnswerResponse extends Answer {
  isDone: boolean;
}

export interface ToastMessage {
  id: number;
  msg: string;
  type: 'error' | 'success';
}
