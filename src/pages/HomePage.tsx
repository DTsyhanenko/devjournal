import { useState, useEffect } from 'react'

import type { Article } from '../types/article'
import type { Category } from '../types/category'
import type { User } from '../types/user'

import { getArticles } from '../services/articleService'
import { getCategories } from '../services/categoryService'
import { getUsers } from '../services/userService'

import Hero from '../components/Hero/Hero'
import ArticleList from '../components/ArticleList/ArticleList'
import styles from './HomePage.module.css'

function HomePage() {
    const [articles, setArticles] = useState<Article[]>([])
    const [categories, setCategories] = useState<Category[]>([])
    const [users, setUsers] = useState<User[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        let ignore = false
        async function loadData() {
            try {
                const [articlesData, categoriesData, usersData] =
                await Promise.all([
                    getArticles(),
                    getCategories(),
                    getUsers()
                ])
                if (!ignore) {
                    setArticles(articlesData)
                    setCategories(categoriesData)
                    setUsers(usersData)
                }
            } catch (err) {
                if (!ignore) {
                    setError(
                        err instanceof Error
                            ? err.message
                            : 'Failed to load data.'
                    )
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
        
    }, [])

    const sortedArticles = [...articles].sort(
        (a, b) =>
            new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime()
    )

    if (isLoading) {
        return <p>Loading articles...</p>
    }

    if (error) {
        return <p role="alert">{error}</p>
    }

    return (
        <>
            <Hero />
            <section>
                <div className={styles.sectionHeader}>
                    <h2>Latest articles</h2>
                    <span>{sortedArticles.length} articles</span>
                </div>
                <ArticleList
                    articles={sortedArticles}
                    categories={categories}
                    users={users}
                />
            </section>
        </>
    )
}

export default HomePage