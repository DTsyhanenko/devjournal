import { ChevronLeft, ChevronRight } from 'lucide-react'
import styles from './Pagination.module.css'

interface PaginationProps {
    currentPage: number
    totalPages: number
    onPageChange: (page: number) => void
}

function Pagination({
    currentPage,
    totalPages,
    onPageChange
}: PaginationProps) {
    if (totalPages <= 1) {
        return null
    }

    const pages = Array.from(
        { length: totalPages },
        (_, index) => index + 1
    )

    return (
        <nav
            className={styles.pagination}
            aria-label="Pagination"
        >
            <button
                type="button"
                className={styles.button}
                disabled={currentPage === 1}
                onClick={() => onPageChange(currentPage - 1)}
                aria-label="Previous page"
            >
                <ChevronLeft size={18} aria-hidden="true" />
            </button>

            {pages.map(page => (
                <button
                    key={page}
                    type="button"
                    className={`${styles.button} ${currentPage === page ? styles.active : ''}`}
                    onClick={() => onPageChange(page)}
                    aria-current={currentPage === page ? 'page' : undefined}
                >
                    {page}
                </button>
            ))}

            <button
                type="button"
                className={styles.button}
                disabled={currentPage === totalPages}
                onClick={() => onPageChange(currentPage + 1)}
                aria-label="Next page"
            >
                <ChevronRight size={18} aria-hidden="true" />
            </button>
        </nav>
    )
}

export default Pagination