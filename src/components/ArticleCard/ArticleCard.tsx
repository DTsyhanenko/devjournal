import { Link } from 'react-router'
import { Clock, UserRound, ArrowUpRight, Code } from 'lucide-react'

import type { Article } from '../../types/article'
import type { Category } from '../../types/category'
import type { User } from '../../types/user'

import styles from './ArticleCard.module.css'

interface ArticleCardProps {
    article: Article
    category: Category | undefined
    author: User | undefined
}

function ArticleCard({
    article,
    category,
    author
}: ArticleCardProps) {
    const formattedDate = new Date(article.createdAt)
    .toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    })
    return (
        <Link to={`/articles/${article.id}`} className={styles.card}>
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
                    <div className={styles.meta}>
                        <span
                            className={styles.category}
                            style={{ color: category?.color ?? 'var(--color-text-secondary)' }}
                        >
                            {category?.name ?? 'Uncategorized'}
                        </span>
                        <span className={styles.readingTime}>
                            <Clock size={16} aria-hidden="true" /> {article.readingTime} min read
                        </span>
                    </div>
                    <h3 className={styles.title}>{article.title}</h3>
                    <p className={styles.excerpt}>{article.excerpt}</p>
                    <div className={styles.footer}>
                        <div className={styles.author}>
                            <UserRound size={16} aria-hidden="true" />
                            <div className={styles.authorInfo}>
                                <span>{author?.name ?? 'Unknown author'}</span>
                                <span className={styles.date}>{formattedDate}</span>
                            </div>
                        </div>
                        <ArrowUpRight size={16} aria-hidden="true" />
                    </div>
                </div>
        </Link>
    )
}

export default ArticleCard