import { Link } from 'react-router'
import { Terminal, Code } from 'lucide-react'
import styles from './Footer.module.css'

const currentYear = new Date().getFullYear()

function Footer() {
    return(
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.top}>
                    <div className={styles.brand}>
                        <Link to="/" className={styles.logo}>
                            <Terminal size={24} aria-hidden="true" />
                            <span>Dev<span className={styles.logoAccent}>Journal</span></span>
                        </Link>
                        <p className={styles.description}>
                            A journal for curious developers.
                        </p>
                    </div>
                    <nav className={styles.nav}>
                        <Link to="/" className={styles.navLink}>
                        Articles
                    </Link>
                    <Link to="/about" className={styles.navLink}>
                        About
                    </Link>
                    <a href="https://github.com/DTsyhanenko/devjournal" target="_blank" rel="noopener noreferrer" aria-label="DevJournal on GitHub" className={styles.navLink}>
                        <Code size={24} aria-hidden="true" />
                    </a>
                    </nav>
                </div>
                <div className={styles.bottom}>
                    <p>© {currentYear} DevJournal. All rights reserved.</p>
                    <p>Built with React & TypeScript.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer