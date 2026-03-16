import Link from 'next/link';
import styles from '../styles/Navigation.module.css';

export default function Navigation() {
    return (
        <nav className={styles.nav}>
            <div className={styles.logo}>
                <Link href="/">Mon Portfolio</Link>
            </div>
            <ul className={styles.navLinks}>
                <li><Link href="/">Accueil</Link></li>
                <li><Link href="/about">À propos</Link></li>
                <li><Link href="/projects">Projets</Link></li>
                <li><Link href="/contact">Contact</Link></li>
            </ul>
        </nav>
    );
}