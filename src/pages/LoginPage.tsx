import { useState, useEffect } from 'react'
import type { FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'
import { Terminal, LogIn, Info } from 'lucide-react'

import type { User } from '../types/user'
import { getUsers } from '../services/userService'
import { useAuth } from '../hooks/useAuth'

import styles from './LoginPage.module.css'

function LoginPage() {

    const { login, isAuthenticated } = useAuth()
    const navigate = useNavigate()

    const [users, setUsers] = useState<User[]>([])
    const [selectedUserId, setSelectedUserId] = useState('')
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        let ignore = false

        async function loadUsers() {
            try {
                const usersData = await getUsers()

                if (!ignore) {
                    setUsers(usersData)
                }
            } catch {
                if (!ignore) {
                    setError('Failed to load demo accounts.')
                }
            } finally {
                if (!ignore) {
                    setIsLoading(false)
                }
            }
        }

        loadUsers()

        return () => {
            ignore = true
        }
    }, [])

    // Verarbeitet die Benutzerauswahl ohne Neuladen der Seite.
    // Nach erfolgreicher Demo-Anmeldung erfolgt die Weiterleitung.

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        const selectedUser = users.find(
            user => user.id === selectedUserId
        )

        if (!selectedUser) {
            setError('Please select a valid account.')
            return
        }

        login(selectedUser)
        navigate('/', { replace: true })
    }

    // Bereits angemeldete Benutzer werden zur Artikelübersicht umgeleitet.

    if (isAuthenticated) {
        return <Navigate to="/" replace />
    }

    return (
        <section className={styles.container}>
            <div className={styles.card}>
                <div className={styles.heading}>
                    <Terminal size={40} aria-hidden="true" />
                    <h1>Sign in to DevJournal</h1>
                    <p>Join the conversation.</p>
                </div>

                <div className={styles.notice}>
                    <Info size={20} aria-hidden="true" />
                    <div>
                        <strong>Demo authentication</strong>
                        <p>
                            Choose an existing demo account to sign in.
                            No password is required.
                        </p>
                    </div>
                </div>

                <form
                    className={styles.form}
                    onSubmit={handleSubmit}
                >
                    <label htmlFor="account">
                        Select account
                    </label>

                    <select
                        id="account"
                        value={selectedUserId}
                        onChange={event =>
                            setSelectedUserId(event.target.value)
                        }
                        disabled={isLoading}
                        required
                    >
                        <option value="">
                            {isLoading
                                ? 'Loading accounts...'
                                : 'Choose a user...'}
                        </option>

                        {users.map(user => (
                            <option key={user.id} value={user.id}>
                                {user.name} (@{user.username})
                            </option>
                        ))}
                    </select>

                    {error && (
                        <p className={styles.error} role="alert">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        className={styles.submitButton}
                        disabled={isLoading || !selectedUserId}
                    >
                        <LogIn size={18} aria-hidden="true" />
                        Sign in
                    </button>
                </form>

                <Link to="/" className={styles.backLink}>
                    Back to articles
                </Link>
            </div>
        </section>
    )
}

export default LoginPage