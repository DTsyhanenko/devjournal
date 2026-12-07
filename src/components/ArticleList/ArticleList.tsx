import ArticleCard from '../ArticleCard/ArticleCard'

import type { Article } from '../../types/article'
import type { Category } from '../../types/category'
import type { User } from '../../types/user'

import styles from './ArticleList.module.css'

interface ArticleListProps {
    articles: Article[]
    categories: Category[]
    users: User[]
}

function ArticleList({
    articles,
    categories,
    users
}: ArticleListProps) {
    if (articles.length === 0) {
        return (
            <p className={styles.empty}>
                No articles found.
            </p>
        )
    }
    return (
        <div className={styles.grid}>
            {articles.map(article => {
                const category = categories.find(
                    category => category.id === article.categoryId
                )

                const author = users.find(
                    user => user.id === article.authorId
                )

                return (
                    <ArticleCard
                        key={article.id}
                        article={article}
                        category={category}
                        author={author}
                    />
                )
            })}
        </div>
    )
}

export default ArticleList