export interface Comment {
    id: string
    articleId: string
    userId: string
    body: string
    createdAt: string
    updatedAt: string | null
}

export type CreateCommentData = Omit<Comment, 'id'>

export type UpdateCommentData = Pick<
    Comment,
    'body' | 'updatedAt'
>