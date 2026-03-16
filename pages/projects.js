import Layout from '../components/Layout';
import ProjectCard from '../components/ProjectCard';
import styles from '../styles/Projects.module.css';

export default function Projects() {
    const projects = [
        {
            title: "Projet 1",
            description: "Description du projet 1",
            image: "/images/project.png",
            link: "/projects/project1"
        },
        {
            title: "Projet 2",
            description: "Description du projet 2",
            image: "/images/project1.png",
            link: "/projects/project2"
        }
    ];

    return (
        <Layout>
            <div className={styles.container}>
                <h1>Mes Projets</h1>
                <div className={styles.projectsGrid}>
                    {projects.map((project, index) => (
                        <ProjectCard key={index} {...project} />
                    ))}
                </div>
            </div>
        </Layout>
    );
}