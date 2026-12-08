import { useState, useEffect } from 'react'

import type { Article } from '../types/article'
import type { Category } from '../types/category'
import type { User } from '../types/user'

import { getArticles } from '../services/articleService'
import { getCategories } from '../services/categoryService'
import { getUsers } from '../services/userService'

import Hero from '../components/Hero/Hero'
import ArticleList from '../components/ArticleList/ArticleList'
import SearchBar from '../components/SearchBar/SearchBar'
import CategoryFilter from '../components/CategoryFilter/CategoryFilter'
import Pagination from '../components/Pagination/Pagination'
import styles from './HomePage.module.css'

const ARTICLES_PER_PAGE = 10

function HomePage() {
    const [articles, setArticles] = useState<Article[]>([])
    const [categories, setCategories] = useState<Category[]>([])
    const [users, setUsers] = useState<User[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('all')
    const [currentPage, setCurrentPage] = useState(1)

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

    const filteredArticles = sortedArticles.filter(article => {
        const matchesSearch = article.title
            .toLowerCase()
            .includes(searchQuery.trim().toLowerCase())

        const matchesCategory =
            selectedCategory === 'all' ||
            article.categoryId === selectedCategory

        return matchesSearch && matchesCategory
    })

    const totalPages = Math.ceil(
        filteredArticles.length / ARTICLES_PER_PAGE
    )

    const startIndex = (currentPage - 1) * ARTICLES_PER_PAGE

    const paginatedArticles = filteredArticles.slice(
        startIndex,
        startIndex + ARTICLES_PER_PAGE
    )

    function handleSearchChange(value: string) {
        setSearchQuery(value)
        setCurrentPage(1)
    }

    function handleCategoryChange(categoryId: string) {
        setSelectedCategory(categoryId)
        setCurrentPage(1)
    }

    if (isLoading) {
        return <p>Loading articles...</p>
    }

    if (error) {
        return <p role="alert">{error}</p>
    }

    return (
        <>
            <Hero />
            <SearchBar
                value={searchQuery}
                onChange={handleSearchChange}
            />

            <CategoryFilter
                categories={categories}
                selectedCategory={selectedCategory}
                onChange={handleCategoryChange}
            />
            <section>
                <div className={styles.sectionHeader}>
                    <h2>Latest articles</h2>
                    <span>{filteredArticles.length} articles</span>
                </div>

                <ArticleList
                    articles={paginatedArticles}
                    categories={categories}
                    users={users}
                />

                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                />
            </section>
        </>
    )
}

export default HomePage