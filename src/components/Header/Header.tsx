import { Link, NavLink } from 'react-router'
import { Terminal, LogIn, Menu, X } from 'lucide-react'
import { useState } from 'react'
import styles from './Header.module.css'

function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const closeMenu = () => {
        setIsMenuOpen(false)
    }

    return (
        <header className={styles.header}>
        <div className={styles.container}>
            <Link to="/" className={styles.logo} onClick={closeMenu}>
                <Terminal size={24} aria-hidden="true" />
                <span>Dev<span className={styles.logoAccent}>Journal</span></span>
            </Link>

            <button
                type="button"
                className={styles.menuToggle}
                onClick={() => setIsMenuOpen(prev => !prev)}
                aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isMenuOpen}
                aria-controls="header-navigation"
            >
                {isMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </button>

            <div id="header-navigation" className={`${styles.navigation} ${isMenuOpen ? styles.navigationOpen : ''}`}>
                <nav className={styles.nav}>
                    <NavLink to="/" end className={styles.navLink} onClick={closeMenu}>
                        Articles
                    </NavLink>
                    <NavLink to="/about" className={styles.navLink} onClick={closeMenu}>
                        About
                    </NavLink>
                </nav>

                <NavLink to="/login" className={styles.signIn} onClick={closeMenu}>
                    <LogIn size={16} aria-hidden="true" />
                    <span>Sign in</span>
                </NavLink>
            </div>

            
        </div>
        </header>
    )
}

export default Header