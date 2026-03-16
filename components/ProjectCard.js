import Image from 'next/image';
import Link from 'next/link';

export default function ProjectCard({ title, description, image, link }) {
    return (
        <div className="project-card">
            <Image
                src={image}
                alt={title}
                width={300}
                height={200}
                layout="responsive"
            />
            <h3>{title}</h3>
            <p>{description}</p>
            <Link href={link}>Voir le projet</Link>
        </div>
    );
}