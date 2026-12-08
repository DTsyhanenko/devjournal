import { useState } from 'react'
import type { ReactNode } from 'react'

import { AuthContext } from './AuthContext'
import type { User } from '../types/user'

interface AuthProviderProps {
    children: ReactNode
}

const STORAGE_KEY = 'devjournal-user'

function AuthProvider({ children }: AuthProviderProps) {

    // Lazy Initialization: Stellt den gespeicherten Benutzer
    // beim Initialisieren der Komponente aus dem LocalStorage wieder her.

    const [user, setUser] = useState<User | null>(() => {
        try {
            const storedUser = localStorage.getItem(STORAGE_KEY)

            return storedUser ? JSON.parse(storedUser) : null
        } catch {
            return null
        }
    })

    // Der Anmeldestatus wird direkt aus dem Benutzer-State abgeleitet.

    const isAuthenticated = user !== null

    // Aktualisiert den globalen Benutzerzustand und speichert
    // die Demo-Sitzung dauerhaft im Browser.

    function login(user: User) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
        setUser(user)
    }

    // Entfernt die gespeicherte Sitzung und setzt den Benutzer-State zurück.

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