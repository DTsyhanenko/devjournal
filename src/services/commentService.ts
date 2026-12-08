import { fetchApi } from './api'

import type {
    Comment,
    CreateCommentData,
    UpdateCommentData
} from '../types/comment'

// Filtert Kommentare serverseitig anhand der Artikel-ID.
// Die JSON-Filterstruktur wird für die Verwendung in der URL kodiert.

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

// Erstellt einen Kommentar. Die eindeutige ID wird vom Backend erzeugt.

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

// Aktualisiert ausschließlich den Kommentartext und das Bearbeitungsdatum.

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

// Löscht einen Kommentar anhand seiner eindeutigen ID.

export function deleteComment(
    id: string
): Promise<void> {
    return fetchApi<void>(`/comments/${id}`, {
        method: 'DELETE'
    })
}