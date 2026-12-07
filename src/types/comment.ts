export interface Comment {
    id: string
    articleId: string
    userId: string
    body: string
    createdAt: string
    updatedAt: string | null
}