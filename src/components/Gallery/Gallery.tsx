import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { SectionHeading } from '../SectionHeading/SectionHeading';
import { Lightbox } from './Lightbox';
import { galleryContent } from '../../config/site';
import styles from './Gallery.module.scss';

export function Gallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { items } = galleryContent;

  return (
    <section id="galeria" className={styles.section} aria-labelledby="gallery-title">
      <div className={styles.container}>
        <SectionHeading id="gallery-title" {...galleryContent} />
        <ul className={styles.mosaic}>
          {items.map((item, index) => (
            <li key={item.id}>
              <button
                type="button"
                className={styles.tile}
                aria-label={`Ampliar imagem: ${item.alt}`}
                aria-haspopup="dialog"
                onClick={() => setOpenIndex(index)}
              >
                <img src={item.src} alt="" loading="lazy" decoding="async" />
                <span className={styles.expand} aria-hidden="true">
                  <Maximize2 />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <Lightbox items={items} index={openIndex} onChange={setOpenIndex} onClose={() => setOpenIndex(null)} />
    </section>
  );
}
