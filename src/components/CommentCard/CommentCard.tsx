import { useState } from 'react'
import type { FormEvent } from 'react'
import { UserRound, Pencil, Trash2 } from 'lucide-react'

import type { Comment } from '../../types/comment'
import type { User } from '../../types/user'

import styles from './CommentCard.module.css'

interface CommentCardProps {
    comment: Comment
    author: User | undefined
    isOwner: boolean
    isSubmitting: boolean
    onUpdate: (id: string, body: string) => Promise<void>
    onDelete: (id: string) => Promise<void>
}

function CommentCard({
    comment,
    author,
    isOwner,
    isSubmitting,
    onUpdate,
    onDelete
}: CommentCardProps) {

    // Verwaltet den lokalen Bearbeitungsmodus und einen temporären
    // Textentwurf unabhängig vom gespeicherten Kommentar.

    const [isEditing, setIsEditing] = useState(false)
    const [editBody, setEditBody] = useState(comment.body)

    const formattedDate = new Date(
        comment.createdAt
    ).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    })

    function handleEdit() {
        setEditBody(comment.body)
        setIsEditing(true)
    }

    function handleCancel() {
        setEditBody(comment.body)
        setIsEditing(false)
    }

    // Beendet den Bearbeitungsmodus erst nach erfolgreicher Speicherung.
    // Bei einem Fehler bleibt der Textentwurf erhalten.

    async function handleSubmit(
        event: FormEvent<HTMLFormElement>
    ) {
        event.preventDefault()

        if (!editBody.trim() || isSubmitting) {
            return
        }

        try {
            await onUpdate(comment.id, editBody)
            setIsEditing(false)
        } catch {
            // Bei einem Fehler bleibt der Textentwurf erhalten.
            // Die Fehlermeldung wird von der übergeordneten Komponente angezeigt.
        }
    }

    // Fordert eine Bestätigung an, um versehentliches Löschen zu verhindern.

    async function handleDelete() {
        const confirmed = window.confirm(
            'Are you sure you want to delete this comment?'
        )

        if (confirmed) {
            await onDelete(comment.id)
        }
    }

    return (
        <article className={styles.card}>
            <div className={styles.header}>
                <div className={styles.avatar}>
                    <UserRound size={20} aria-hidden="true" />
                </div>

                <div className={styles.authorInfo}>
                    <strong>
                        {author?.name ?? 'Unknown user'}
                    </strong>

                    <span className={styles.date}>
                        {formattedDate}
                        {comment.updatedAt && ' · Edited'}
                    </span>
                </div>

                {isOwner && !isEditing && (
                    <div className={styles.actions}>
                        <button
                            type="button"
                            onClick={handleEdit}
                            disabled={isSubmitting}
                            aria-label="Edit comment"
                        >
                            <Pencil size={16} aria-hidden="true" />
                        </button>

                        <button
                            type="button"
                            className={styles.deleteButton}
                            onClick={handleDelete}
                            disabled={isSubmitting}
                            aria-label="Delete comment"
                        >
                            <Trash2 size={16} aria-hidden="true" />
                        </button>
                    </div>
                )}
            </div>

            {isEditing && isOwner ? (
                <form
                    className={styles.editForm}
                    onSubmit={handleSubmit}
                >
                    <textarea
                        value={editBody}
                        onChange={event =>
                            setEditBody(event.target.value)
                        }
                        aria-label="Edit comment text"
                        disabled={isSubmitting}
                        rows={4}
                        required
                    />

                    <div className={styles.editActions}>
                        <button
                            type="button"
                            className={styles.cancelButton}
                            onClick={handleCancel}
                            disabled={isSubmitting}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className={styles.saveButton}
                            disabled={
                                isSubmitting || !editBody.trim()
                            }
                        >
                            Save changes
                        </button>
                    </div>
                </form>
            ) : (
                <p className={styles.body}>
                    {comment.body}
                </p>
            )}
        </article>
    )
}

export default CommentCard