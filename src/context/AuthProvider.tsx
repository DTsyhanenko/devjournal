import { useState } from 'react'
import type { ReactNode } from 'react'

import { AuthContext } from './AuthContext'
import type { User } from '../types/user'

interface AuthProviderProps {
    children: ReactNode
}

const STORAGE_KEY = 'devjournal-user'

function AuthProvider({ children }: AuthProviderProps) {
    const [user, setUser] = useState<User | null>(() => {
        try {
            const storedUser = localStorage.getItem(STORAGE_KEY)

            return storedUser ? JSON.parse(storedUser) : null
        } catch {
            return null
        }
    })

    const isAuthenticated = user !== null

    function login(user: User) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
        setUser(user)
    }

    function logout() {
        localStorage.removeItem(STORAGE_KEY)
        setUser(null)
    }

    return (
        <AuthContext.Provider
            value={{ user, isAuthenticated, login, logout }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider