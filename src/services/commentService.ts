import { fetchApi } from './api'

import type {
    Comment,
    CreateCommentData,
    UpdateCommentData
} from '../types/comment'

export function getCommentsByArticleId(
    articleId: string
): Promise<Comment[]> {
    const query = encodeURIComponent(
        JSON.stringify({
            articleId: { eq: articleId }
        })
    )

    return fetchApi<Comment[]>(`/comments?_where=${query}`)
}

export function createComment(
    data: CreateCommentData
): Promise<Comment> {
    return fetchApi<Comment>('/comments', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    })
}

export function updateComment(
    id: string,
    data: UpdateCommentData
): Promise<Comment> {
    return fetchApi<Comment>(`/comments/${id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    })
}

export function deleteComment(
    id: string
): Promise<void> {
    return fetchApi<void>(`/comments/${id}`, {
        method: 'DELETE'
    })
}