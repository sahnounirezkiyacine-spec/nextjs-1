import Image from 'next/image';
import Layout from '../components/Layout';
import styles from '../styles/Home.module.css';

export default function Home() {
    return (
        <Layout>
            <div className={styles.container}>
                <section className={styles.hero}>
                    <div className={styles.heroContent}>
                        <h1>Bienvenue sur mon portfolio</h1>
                        <p>Développeur Next.js passionné</p>
                    </div>
                    <div className={styles.heroImage}>
                        <Image
                            src="/images/Profile.png"
                            alt="Photo de profil"
                            width={300}
                            height={300}
                            className={styles.profileImage}
                        />
                    </div>
                </section>

                <section className={styles.skills}>
                    <h2>Mes Skills</h2>
                    <div className={styles.skillsGrid}>
                        <div className={styles.skill}>React</div>
                        <div className={styles.skill}>Next.js</div>
                        <div className={styles.skill}>JavaScript</div>
                        <div className={styles.skill}>CSS</div>
                    </div>
                </section>
            </div>
        </Layout>
    );
}