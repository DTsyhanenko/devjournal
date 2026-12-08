import type { Category } from '../../types/category'
import styles from './CategoryFilter.module.css'

interface CategoryFilterProps {
    categories: Category[]
    selectedCategory: string
    onChange: (categoryId: string) => void
}

function CategoryFilter({
    categories,
    selectedCategory,
    onChange
}: CategoryFilterProps) {
    return (
        <div
            className={styles.filters}
            role="group"
            aria-label="Filter by category"
        >
            <button
                type="button"
                className={`${styles.button} ${selectedCategory === 'all' ? styles.active : ''}`}
                onClick={() => onChange('all')}
                aria-pressed={selectedCategory === 'all'}
            >
                All
            </button>

            {categories.map(category => (
                <button
                    key={category.id}
                    type="button"
                    className={`${styles.button} ${selectedCategory === category.id ? styles.active : ''}`}
                    onClick={() => onChange(category.id)}
                    aria-pressed={selectedCategory === category.id}
                >
                    {category.name}
                </button>
            ))}
        </div>
    )
}

export default CategoryFilter