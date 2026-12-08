import { useState, useEffect } from 'react'

import type { Comment } from '../../types/comment'
import type { User } from '../../types/user'

import {
    getCommentsByArticleId,
    createComment,
    updateComment,
    deleteComment
} from '../../services/commentService'

import { useAuth } from '../../hooks/useAuth'
import styles from './CommentSection.module.css'

import { Link } from 'react-router'
import { MessageSquare } from 'lucide-react'

import CommentForm from '../CommentForm/CommentForm'
import CommentList from '../CommentList/CommentList'

interface CommentSectionProps {
    articleId: string
    users: User[]
}

function CommentSection({
    articleId,
    users
}: CommentSectionProps) {
    const { user } = useAuth()

    const [comments, setComments] = useState<Comment[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [actionError, setActionError] = useState<string | null>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)

    useEffect(() => {
        let ignore = false

        async function loadComments() {
            setIsLoading(true)
            setError(null)

            try {
                const commentsData =
                    await getCommentsByArticleId(articleId)

                if (!ignore) {
                    setComments(commentsData)
                }
            } catch {
                if (!ignore) {
                    setError('Failed to load comments.')
                }
            } finally {
                if (!ignore) {
                    setIsLoading(false)
                }
            }
        }

        loadComments()

        return () => {
            ignore = true
        }
    }, [articleId])

    async function handleCreateComment(body: string) {
        if (!user || !body.trim() || isSubmitting) {
            throw new Error('Comment action is not available.')
        }

        setIsSubmitting(true)
        setActionError(null)

        try {
            const newComment = await createComment({
                articleId,
                userId: user.id,
                body: body.trim(),
                createdAt: new Date().toISOString(),
                updatedAt: null
            })

            setComments(prev => [...prev, newComment])
        } catch {
            setActionError('Failed to create comment.')
            throw new Error('Failed to create comment.')
        } finally {
            setIsSubmitting(false)
        }
    }

    async function handleUpdateComment(id: string, body: string) {
        const comment = comments.find(item => item.id === id)

        if (
            !user ||
            !comment ||
            comment.userId !== user.id ||
            !body.trim() ||
            isSubmitting
        ) {
            throw new Error('Comment action is not available.')
        }

        setIsSubmitting(true)
        setActionError(null)

        try {
            const updatedComment = await updateComment(id, {
                body: body.trim(),
                updatedAt: new Date().toISOString()
            })

            setComments(prev =>
                prev.map(comment =>
                    comment.id === id
                        ? updatedComment
                        : comment
                )
            )
        } catch {
            setActionError('Failed to update comment.')
            throw new Error('Failed to update comment.')
        } finally {
            setIsSubmitting(false)
        }
    }

    async function handleDeleteComment(id: string) {
        const comment = comments.find(item => item.id === id)

        if (
            !user ||
            !comment ||
            comment.userId !== user.id ||
            isSubmitting
        ) {
            return
        }

        setIsSubmitting(true)
        setActionError(null)

        try {
            await deleteComment(id)

            setComments(prev =>
                prev.filter(comment => comment.id !== id)
            )
        } catch {
            setActionError('Failed to delete comment.')
        } finally {
            setIsSubmitting(false)
        }
    }

    const sortedComments = [...comments].sort(
        (a, b) =>
            new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime()
    )

    return (
        <section className={styles.section}>
            <div className={styles.heading}>
                <h2>Comments ({comments.length})</h2>
                <MessageSquare size={22} aria-hidden="true" />
            </div>

            {isLoading ? (
                <p className={styles.status}>
                    Loading comments...
                </p>
            ) : error ? (
                <p className={styles.error} role="alert">
                    {error}
                </p>
            ) : (
                <>
                    {user ? (
                        <CommentForm
                            key={user.id}
                            user={user}
                            isSubmitting={isSubmitting}
                            onSubmit={handleCreateComment}
                        />
                    ) : (
                        <div className={styles.guestNotice}>
                            <p>
                                Join the conversation.
                                {' '}
                                <Link to="/login">
                                    Sign in
                                </Link>
                                {' '}to leave a comment.
                            </p>
                        </div>
                    )}

                    {actionError && (
                        <p className={styles.error} role="alert">
                            {actionError}
                        </p>
                    )}

                    <CommentList
                        comments={sortedComments}
                        users={users}
                        currentUserId={user?.id}
                        isSubmitting={isSubmitting}
                        onUpdate={handleUpdateComment}
                        onDelete={handleDeleteComment}
                    />
                </>
            )}
        </section>
    )
}

export default CommentSection