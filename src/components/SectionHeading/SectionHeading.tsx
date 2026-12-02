import type { ReactNode } from 'react';
import styles from './SectionHeading.module.scss';

interface SectionHeadingProps {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  centered?: boolean;
}

export function SectionHeading({ id, eyebrow, title, description, centered = false }: SectionHeadingProps) {
  return (
    <header className={centered ? `${styles.heading} ${styles.centered}` : styles.heading}>
      <div>
        {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
        <h2 id={id} className={styles.title}>{title}</h2>
      </div>
      {description && <p className={styles.description}>{description}</p>}
    </header>
  );
}
