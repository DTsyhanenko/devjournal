import { fetchApi } from './api'
import type { Article } from '../types/article'

export function getArticles(): Promise<Article[]> {
  return fetchApi<Article[]>('/articles')
}

export function getArticleById(id: string): Promise<Article> {
    return fetchApi<Article>(`/articles/${id}`)
}