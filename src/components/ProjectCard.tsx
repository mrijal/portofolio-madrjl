import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
  slug: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
}

export default function ProjectCard({ slug, title, description, image, tags }: ProjectCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={image} alt={title} className={styles.image} />
        <div className={styles.overlay}>
          <Link href={`/projects/${slug}`} className={styles.viewBtn}>
            View Case Study
          </Link>
        </div>
      </div>
      <div className={styles.content}>
        <div className={styles.tags}>
          {tags.map((tag) => (
            <span key={tag} className={styles.tag}>{tag}</span>
          ))}
        </div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <Link href={`/projects/${slug}`} className={styles.link}>
          Read Case Study <ArrowUpRight size={18} />
        </Link>
      </div>
    </div>
  );
}
