import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router'

import type { Article } from '../types/article'
import type { Category } from '../types/category'
import type { User } from '../types/user'

import { getArticleById } from '../services/articleService'
import { getCategories } from '../services/categoryService'
import { getUsers } from '../services/userService'
import CommentSection from '../components/CommentSection/CommentSection'

import { ApiError } from '../services/api'

import { ArrowLeft, Clock, UserRound, Code } from 'lucide-react'
import styles from './ArticlePage.module.css'

function ArticlePage() {

    // Liest die Artikel-ID aus der dynamischen URL.

    const { id } = useParams<{ id: string }>()

    const [article, setArticle] = useState<Article | null>(null)
    const [categories, setCategories] = useState<Category[]>([])
    const [users, setUsers] = useState<User[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    // Lädt den Artikel und die zugehörigen Metadaten erneut,
    // sobald sich die Artikel-ID in der URL ändert.

    useEffect(() => {
        let ignore = false
        async function loadData() {
            if (!id) {
                setError('Article ID is missing.')
                setIsLoading(false)
                return
            }

            setIsLoading(true)
            setError(null)
            setArticle(null)

            try {
                const [articleData, categoriesData, usersData] =
                    await Promise.all([
                        getArticleById(id),
                        getCategories(),
                        getUsers()
                    ])
                if (!ignore) {
                    setArticle(articleData)
                    setCategories(categoriesData)
                    setUsers(usersData)
                }

            // Unterscheidet einen 404-Fehler von allgemeinen API-Fehlern.
                
            } catch (err) {
                if (!ignore) {
                    if (err instanceof ApiError && err.status === 404) {
                        setError('Article not found.')
                    } else {
                        setError('Failed to load article.')
                    }
                }
            } finally {
                if (!ignore) {
                    setIsLoading(false)
                }
            }
        }

        loadData()

        return () => {
            ignore = true
        }
        
    }, [id])

    if (isLoading) {
        return <p>Loading article...</p>
    }

    if (error) {
        return (
            <section className={styles.article}>
                <Link to="/" className={styles.backLink}>
                    <ArrowLeft size={16} aria-hidden="true" />
                    Back to articles
                </Link>

                <p role="alert">{error}</p>
            </section>
        )
    }

    if (!article) {
        return <p>Article not found.</p>
    }

    const category = categories.find(
        category => category.id === article.categoryId
    )

    const author = users.find(
        user => user.id === article.authorId
    )

    const formattedDate = new Date(article.createdAt)
        .toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        })

    return (
        <article className={styles.article}>
            <Link to="/" className={styles.backLink}>
                <ArrowLeft size={16} aria-hidden="true" />
                Back to articles
            </Link>

            <div className={styles.meta}>
                <span
                    className={styles.category}
                    style={{
                        color: category?.color
                            ?? 'var(--color-text-secondary)'
                    }}
                >
                    {category?.name ?? 'Uncategorized'}
                </span>

                <span className={styles.readingTime}>
                    <Clock size={16} aria-hidden="true" />
                    {article.readingTime} min read
                </span>
            </div>

            <h1 className={styles.title}>{article.title}</h1>

            <p className={styles.excerpt}>{article.excerpt}</p>

            <div className={styles.author}>
                <UserRound size={24} aria-hidden="true" />

                <div className={styles.authorInfo}>
                    <span>{author?.name ?? 'Unknown author'}</span>
                    <span className={styles.date}>{formattedDate}</span>
                </div>
            </div>

            <div className={styles.preview}>
                <div className={styles.previewHeader}>
                    <div className={styles.dots}>
                        <span className={styles.red}></span>
                        <span className={styles.yellow}></span>
                        <span className={styles.green}></span>
                    </div>

                    <Code size={16} aria-hidden="true" />
                </div>

                <pre>
                    <code>{article.coverCode}</code>
                </pre>
            </div>

            <div className={styles.content}>
                {article.content}
            </div>
            <CommentSection
                key={article.id}
                articleId={article.id}
                users={users}
            />
        </article>
    )
}

export default ArticlePage