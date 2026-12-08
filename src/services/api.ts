const API_URL = import.meta.env.VITE_API_URL

export class ApiError extends Error {
    readonly status: number

    constructor(message: string, status: number) {
        super(message)
        this.name = 'ApiError'
        this.status = status
    }
}

/**
 * Zentrale, generische Funktion für REST-API-Anfragen.
 * Unterstützt verschiedene HTTP-Methoden und vereinheitlicht
 * die Behandlung von HTTP-Fehlern.
 */

export async function fetchApi<T>(
    endpoint: string,
    options?: RequestInit
): Promise<T> {
    const response = await fetch(`${API_URL}${endpoint}`, options)

    if (!response.ok) {
      throw new ApiError(
          `API request failed: ${response.status}`,
          response.status
      )
    }

    // DELETE-Anfragen können eine leere Antwort zurückgeben.
    // In diesem Fall darf die Antwort nicht als JSON geparst werden.

    if (response.status === 204 || options?.method === 'DELETE') {
        return undefined as T
    }

    return response.json()
}