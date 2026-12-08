import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'

/**
 * Custom Hook für den zentralen Zugriff auf den AuthContext.
 * Stellt sicher, dass der Zugriff innerhalb eines AuthProviders erfolgt.
 */

export function useAuth() {
    const context = useContext(AuthContext)

    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider')
    }

    return context
}