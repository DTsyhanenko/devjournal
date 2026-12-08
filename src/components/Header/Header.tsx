import { Link, NavLink } from 'react-router'
import { Terminal, LogIn, Menu, X, UserRound, LogOut } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../../hooks/useAuth'
import styles from './Header.module.css'

function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const { user, logout } = useAuth()

    const closeMenu = () => {
        setIsMenuOpen(false)
    }

    function handleLogout() {
        logout()
        closeMenu()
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

                {user ? (
                    <div className={styles.authActions}>
                        <div className={styles.user}>
                            <UserRound size={18} aria-hidden="true" />
                            <span>{user.name}</span>
                        </div>

                        <button
                            type="button"
                            className={styles.signOut}
                            onClick={handleLogout}
                        >
                            <LogOut size={16} aria-hidden="true" />
                            <span>Sign out</span>
                        </button>
                    </div>
                ) : (
                    <NavLink
                        to="/login"
                        className={styles.signIn}
                        onClick={closeMenu}
                    >
                        <LogIn size={16} aria-hidden="true" />
                        <span>Sign in</span>
                    </NavLink>
                )}
            </div>

            
        </div>
        </header>
    )
}

export default Header