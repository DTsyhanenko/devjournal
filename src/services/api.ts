const API_URL = import.meta.env.VITE_API_URL

export class ApiError extends Error {
    readonly status: number

    constructor(message: string, status: number) {
        super(message)
        this.name = 'ApiError'
        this.status = status
    }
}

export async function fetchApi<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${API_URL}${endpoint}`)

    if (!response.ok) {
      throw new ApiError(
          `API request failed: ${response.status}`,
          response.status
      )
    }

    return response.json()
}