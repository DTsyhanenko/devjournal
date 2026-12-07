import { fetchApi } from './api'
import type { Category } from '../types/category'

export function getCategories(): Promise<Category[]> {
  return fetchApi<Category[]>('/categories')
}