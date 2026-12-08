import { useState } from 'react'
import type { FormEvent } from 'react'
import { UserRound, Send } from 'lucide-react'

import type { User } from '../../types/user'
import styles from './CommentForm.module.css'

interface CommentFormProps {
    user: User
    isSubmitting: boolean
    onSubmit: (body: string) => Promise<void>
}

function CommentForm({
    user,
    isSubmitting,
    onSubmit
}: CommentFormProps) {
    const [body, setBody] = useState('')

    // Verhindert leere Kommentare und mehrfache Übermittlungen.
    // Das Eingabefeld wird erst nach erfolgreicher Speicherung geleert.

    async function handleSubmit(
        event: FormEvent<HTMLFormElement>
    ) {
        event.preventDefault()

        if (!body.trim() || isSubmitting) {
            return
        }

        try {
            await onSubmit(body)
            setBody('')
        } catch {
            // Bei einem Fehler bleibt der Textentwurf erhalten.
            // Die Fehlermeldung wird von der übergeordneten Komponente angezeigt.
        }
    }

    return (
        <form
            className={styles.form}
            onSubmit={handleSubmit}
        >
            <div className={styles.author}>
                <UserRound size={20} aria-hidden="true" />
                <span>Posting as {user.name}</span>
            </div>

            <textarea
                value={body}
                onChange={event => setBody(event.target.value)}
                placeholder="Share your thoughts..."
                aria-label="Write a comment"
                rows={4}
                disabled={isSubmitting}
                required
            />

            <div className={styles.actions}>
                <button
                    type="submit"
                    className={styles.submitButton}
                    disabled={isSubmitting || !body.trim()}
                >
                    <Send size={16} aria-hidden="true" />
                    Post comment
                </button>
            </div>
        </form>
    )
}

export default CommentForm