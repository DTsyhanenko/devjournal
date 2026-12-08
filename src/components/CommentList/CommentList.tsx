import type { Comment } from '../../types/comment'
import type { User } from '../../types/user'

import CommentCard from '../CommentCard/CommentCard'
import styles from './CommentList.module.css'

interface CommentListProps {
    comments: Comment[]
    users: User[]
    currentUserId: string | undefined
    isSubmitting: boolean
    onUpdate: (id: string, body: string) => Promise<void>
    onDelete: (id: string) => Promise<void>
}

function CommentList({
    comments,
    users,
    currentUserId,
    isSubmitting,
    onUpdate,
    onDelete
}: CommentListProps) {
    if (comments.length === 0) {
        return (
            <p className={styles.empty}>
                No comments yet. Be the first to comment!
            </p>
        )
    }

    return (
        <div className={styles.list}>

            {/* Ordnet jedem Kommentar seinen Autor und die Bearbeitungsrechte zu. */}
            
            {comments.map(comment => {
                const author = users.find(
                    user => user.id === comment.userId
                )

                return (
                    <CommentCard
                        key={`${comment.id}-${currentUserId ?? 'guest'}`}
                        comment={comment}
                        author={author}
                        isOwner={currentUserId === comment.userId}
                        isSubmitting={isSubmitting}
                        onUpdate={onUpdate}
                        onDelete={onDelete}
                    />
                )
            })}
        </div>
    )
}

export default CommentList