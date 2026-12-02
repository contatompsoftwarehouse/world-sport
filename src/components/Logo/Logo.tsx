import styles from './Logo.module.scss';

export function Logo() {
  return (
    <a className={styles.logo} href="#inicio" aria-label="World Sport — ir para o início">
      <svg className={styles.mark} viewBox="0 0 36 36" aria-hidden="true" focusable="false">
        <path d="M5 11h5l3 10 4-10h4l3 10 4-10h5l-7 15h-5l-2-8-4 8h-5z" fill="currentColor" />
      </svg>
      <span>WORLD<span className={styles.accent}> SPORT</span></span>
    </a>
  );
}
