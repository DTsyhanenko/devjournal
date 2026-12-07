import styles from './Hero.module.css';

function Hero() {
    return (
        <section className={styles.hero}>
            <h1>Explore. Learn. <span>Build.</span></h1>
            <p className={styles.subTitle}>A journal for curious developers.</p>
            <p>Explore articles, tutorials and insights on modern web development.</p>
        </section>
    )
}

export default Hero