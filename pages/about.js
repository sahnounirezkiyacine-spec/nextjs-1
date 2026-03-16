import Layout from '../components/Layout';
import styles from '../styles/About.module.css';

export default function About() {
    return (
        <Layout>
            <div className={styles.container}>
                <h1>À propos de moi</h1>
                <div className={styles.content}>
                    <p>
                        Je suis un développeur passionné avec X années d'expérience
                        dans le développement web. Je me spécialise dans la création
                        d'applications web modernes avec React et Next.js.
                    </p>
                    <h2>Expérience</h2>
                    <ul>
                        <li>Entreprise B - Développeur Full Stack (2025-2026)</li>
                    </ul>
                    <h2>Formation</h2>
                    <ul>
                        <li>Master en Informatique</li>
                    </ul>
                </div>
            </div>
        </Layout>
    );
}