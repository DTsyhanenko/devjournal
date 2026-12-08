import { createContext } from 'react'
import type { User } from '../types/user'

interface AuthContextType {
    user: User | null
    isAuthenticated: boolean
    login: (user: User) => void
    logout: () => void
}

// Definiert den global verfügbaren Authentifizierungskontext.
// Undefined ermöglicht die Erkennung eines fehlenden Providers.

export const AuthContext =
    createContext<AuthContextType | undefined>(undefined)