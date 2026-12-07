import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import styles from './NotFoundPage.module.css'

function NotFoundPage() {
    return (
        <section className={styles.container}>
            <span className={styles.errorCode}>404</span>
            <h2>Page Not Found</h2>
            <p>The page you are looking for does not exist.</p>
            <Link to="/" className={styles.backButton}>
                <ArrowLeft size={16} aria-hidden="true" />
                <span>Back to articles</span>
            </Link>
        </section>
    )
}

export default NotFoundPage