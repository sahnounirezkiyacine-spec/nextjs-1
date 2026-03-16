import Layout from '../components/Layout';
import styles from '../styles/Contact.module.css';

export default function Contact() {
    return (
        <Layout>
            <div className={styles.container}>
                <h1>Me contacter</h1>
                <form className={styles.contactForm}>
                    <div className={styles.formGroup}>
                        <label htmlFor="name">Nom :</label>
                        <input type="text" id="name" name="name" required />
                    </div>
                    <div className={styles.formGroup}>
                        <label htmlFor="email">Email :</label>
                        <input type="email" id="email" name="email" required />
                    </div>
                    <div className={styles.formGroup}>
                        <label htmlFor="message">Message :</label>
                        <textarea id="message" name="message" rows="5" required />
                    </div>
                    <button type="submit">Envoyer</button>
                </form>

                <div className={styles.socialLinks}>
                    <h2>Retrouvez-moi sur :</h2>
                    <ul>
                        <li><a href="https://github.com">GitHub</a></li>
                        <li><a href="https://linkedin.com">LinkedIn</a></li>
                        <li><a href="https://twitter.com">Twitter</a></li>
                    </ul>
                </div>
            </div>
        </Layout>
    );
}