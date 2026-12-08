import { Link } from 'react-router'
import {
    Terminal,
    BookOpen,
    GraduationCap,
    Code,
    MessageSquare,
    ArrowRight
} from 'lucide-react'

import styles from './AboutPage.module.css'

const features = [
    {
        title: 'Explore',
        description: 'Discover new technologies and development practices.',
        icon: BookOpen
    },
    {
        title: 'Learn',
        description: 'Expand your knowledge with articles and tutorials.',
        icon: GraduationCap
    },
    {
        title: 'Build',
        description: 'Apply what you learn to your own projects.',
        icon: Code
    },
    {
        title: 'Connect',
        description: 'Share your thoughts and join the discussion.',
        icon: MessageSquare
    }
]

const technologies = [
    'React',
    'TypeScript',
    'Vite',
    'React Router',
    'JSON Server',
    'CSS Modules',
    'Lucide React'
]

function AboutPage() {
    return (
        <div className={styles.container}>
            <section className={styles.hero}>
                <Terminal size={48} aria-hidden="true" />
                <h1>About DevJournal</h1>
                <p className={styles.tagline}>
                    Explore. Learn. Build.
                </p>
                <p>
                    A space for developers to explore new ideas,
                    share knowledge and grow together.
                </p>
            </section>

            <section className={styles.section}>
                <h2>Our mission</h2>
                <p>
                    DevJournal brings together articles, tutorials
                    and discussions about modern web development.
                    Our goal is to make technical knowledge
                    accessible and encourage continuous learning.
                </p>

                <div className={styles.features}>
                    {features.map(feature => (
                        <div
                            key={feature.title}
                            className={styles.feature}
                        >
                            <feature.icon
                                size={28}
                                aria-hidden="true"
                            />
                            <h3>{feature.title}</h3>
                            <p>{feature.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className={styles.section}>
                <h2>Built with</h2>

                <div className={styles.technologies}>
                    {technologies.map(technology => (
                        <span key={technology}>
                            {technology}
                        </span>
                    ))}
                </div>
            </section>

            <section className={styles.projectNote}>
                <h2>About this project</h2>
                <p>
                    DevJournal is an educational project
                    demonstrating modern frontend development
                    with React and TypeScript, REST API
                    integration and component-based architecture.
                </p>
                <p>
                    The application uses a mock backend and
                    demo authentication for educational purposes.
                </p>
            </section>

            <Link to="/" className={styles.cta}>
                Explore articles
                <ArrowRight size={18} aria-hidden="true" />
            </Link>
        </div>
    )
}

export default AboutPage