import { useEffect, useId, useRef, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { Button } from '../Button/Button';
import { Logo } from '../Logo/Logo';
import { navItems, whatsappUrl } from '../../config/site';
import styles from './Header.module.scss';

export function Header() {
  const [open, setOpen] = useState(false);
  const [overHero, setOverHero] = useState(true);
  const menuId = useId();
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const hero = document.getElementById('hero-visual');
    const header = headerRef.current;
    if (!hero || !header || !('IntersectionObserver' in window)) return;

    const headerBottom = Math.ceil(header.getBoundingClientRect().bottom);
    const scrollPadding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
    const cutoff = Math.max(headerBottom, scrollPadding || 0) + 1;
    const observer = new IntersectionObserver(
      ([entry]) => setOverHero(entry.isIntersecting),
      { rootMargin: `-${cutoff}px 0px 0px 0px` },
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    firstLinkRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    };

    const desktop = window.matchMedia('(min-width: 1024px)');
    const onResize = () => {
      if (desktop.matches) setOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    desktop.addEventListener('change', onResize);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      desktop.removeEventListener('change', onResize);
    };
  }, [open]);

  return (
    <header className={`${styles.header} ${overHero ? styles.glass : ''}`} ref={headerRef}>
      <div className={styles.inner}>
        <Logo />
        <nav id={menuId} className={`${styles.nav} ${open ? styles.navOpen : ''}`} aria-label="Principal">
          <ul className={styles.list}>
            {navItems.map((item, index) => (
              <li key={item.href}>
                <a
                  ref={index === 0 ? firstLinkRef : undefined}
                  className={styles.link}
                  href={item.href}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.actions}>
          <div className={styles.headerCta}>
            <Button href={whatsappUrl} external compact icon={<MessageCircle aria-hidden="true" />}>
              <span className={styles.bookingLabel}>Reservar quadra</span>
              <span className={styles.shortBookingLabel}>Reservar<span className="sr-only"> quadra</span></span>
            </Button>
          </div>
          <button
            ref={toggleRef}
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
