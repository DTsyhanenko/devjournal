import { Search } from 'lucide-react'
import styles from './SearchBar.module.css'

interface SearchBarProps {
    value: string
    onChange: (value: string) => void
}

function SearchBar({ value, onChange }: SearchBarProps) {
    return (
        <div className={styles.searchBar}>
            <Search size={20} aria-hidden="true" />

            <input
                type="search"
                placeholder="Search articles..."
                aria-label="Search articles"
                value={value}
                onChange={event => onChange(event.target.value)}
            />
        </div>
    )
}

export default SearchBar