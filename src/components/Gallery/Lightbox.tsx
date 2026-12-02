import { useEffect, useRef, type KeyboardEvent, type MouseEvent } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { galleryContent, type GalleryItem } from '../../config/site';
import styles from './Lightbox.module.scss';

interface LightboxProps {
  items: readonly GalleryItem[];
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
}

export function Lightbox({ items, index, onChange, onClose }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { lightbox } = galleryContent;
  const current = index === null ? null : items[index];
  const total = items.length;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (index !== null && !dialog.open) dialog.showModal();
    if (index === null && dialog.open) dialog.close();
  }, [index]);

  const go = (direction: 1 | -1) => {
    if (index === null) return;
    onChange((index + direction + total) % total);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    go(event.key === 'ArrowRight' ? 1 : -1);
  };

  const onBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label={lightbox.label}
      onClose={onClose}
      onKeyDown={onKeyDown}
      onClick={onBackdropClick}
    >
      <div className={styles.viewer}>
        <div className={styles.toolbar}>
          <span>{lightbox.label}</span>
          <button type="button" className={styles.button} aria-label={lightbox.close} onClick={onClose}>
            <X aria-hidden="true" />
          </button>
        </div>

        {current && <img key={current.id} className={styles.image} src={current.src} alt={current.alt} />}

        <div className={styles.navigation}>
          <button type="button" className={styles.button} aria-label={lightbox.previous} onClick={() => go(-1)}>
            <ChevronLeft aria-hidden="true" />
          </button>
          <p className={styles.caption} aria-live="polite">
            {index !== null && (
              <>
                <span className={styles.count}>{index + 1} de {total}</span>
                {current?.alt}
              </>
            )}
          </p>
          <button type="button" className={styles.button} aria-label={lightbox.next} onClick={() => go(1)}>
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </dialog>
  );
}
