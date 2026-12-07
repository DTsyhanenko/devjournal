import { fetchApi } from './api'
import type { User } from '../types/user'

export function getUsers(): Promise<User[]> {
  return fetchApi<User[]>('/users')
}