import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight, LayoutGrid, MessageCircle, Pause, Play } from 'lucide-react';
import { Button } from '../Button/Button';
import { buildWhatsappUrl, heroContent, venueDetails } from '../../config/site';
import styles from './Hero.module.scss';

const { slides } = heroContent;
const AUTOPLAY_DELAY = 6500;
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
const { openingDays, courtCount } = venueDetails;
const courtSummary = courtCount === null
  ? `${slides.length} modalidades`
  : `${courtCount} ${courtCount === 1 ? 'quadra' : 'quadras'}`;

export function Hero() {
  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(() => !window.matchMedia(REDUCED_MOTION).matches);
  const [isHovered, setHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const rotationRef = useRef<HTMLButtonElement>(null);
  const isRotating = autoPlay && !isHovered && !hasFocus;
  const slide = slides[active];
  const reservationUrl = buildWhatsappUrl(
    `Olá! Gostaria de reservar um horário para jogar ${slide.name.toLocaleLowerCase('pt-BR')} no World Sport.`,
  );

  useEffect(() => {
    const preference = window.matchMedia(REDUCED_MOTION);
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setAutoPlay(false);
    };
    preference.addEventListener('change', onChange);
    return () => preference.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!isRotating) return;

    const timer = window.setTimeout(() => {
      setActive((current) => (current + 1) % slides.length);
    }, AUTOPLAY_DELAY);

    return () => window.clearTimeout(timer);
  }, [active, isRotating]);

  const move = (direction: 1 | -1) => {
    setActive((current) => (current + direction + slides.length) % slides.length);
  };

  const onChoicesKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();

    const buttons = Array.from(event.currentTarget.querySelectorAll('button'));
    const index = buttons.indexOf(event.target as HTMLButtonElement);
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    const next = (index + direction + slides.length) % slides.length;
    setActive(next);
    buttons[next].focus();
  };

  return (
    <section
      id="inicio"
      className={styles.hero}
      aria-labelledby="hero-title"
      aria-roledescription="carrossel"
      onFocus={(event) => setHasFocus(event.target !== rotationRef.current)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false);
      }}
    >
      <div id="hero-visual" className={styles.stage}>
        <div className={styles.backdrop} aria-hidden="true">
          {slides.map((item, index) => (
            <picture key={item.id} className={index === active ? styles.visible : undefined}>
              <source media="(max-width: 767px)" srcSet={item.mobilePhoto} />
              <img
                className={styles.photo}
                src={item.photo}
                alt=""
                width={1536}
                height={1024}
                loading={index === 0 ? 'eager' : 'lazy'}
                fetchPriority={index === 0 ? 'high' : 'low'}
              />
            </picture>
          ))}
        </div>

        <div className={styles.content}>
          <div className={styles.intro}>
            <h1 id="hero-title" className={styles.title}>
              {slide.titleStart}{' '}<em>{slide.titleHighlight}</em>
            </h1>
            <p className={styles.description}>{slide.description}</p>
            <div
              className={styles.actions}
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') setHovered(true);
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === 'mouse') setHovered(false);
              }}
            >
              <Button href={reservationUrl} external icon={<MessageCircle aria-hidden="true" />}>
                Reservar quadra
              </Button>
              <Button href={`#${slide.id}`} variant="secondary">Ver quadra</Button>
            </div>
          </div>

          <div className={styles.bottom}>
            <dl className={styles.facts}>
              <div className={styles.fact}>
                <CalendarDays aria-hidden="true" />
                <dt>Funcionamento</dt>
                <dd>{openingDays}</dd>
              </div>
              <div className={styles.fact}>
                <LayoutGrid aria-hidden="true" />
                <dt>Estrutura</dt>
                <dd>{courtSummary}</dd>
              </div>
            </dl>
            <div className={styles.controls} role="group" aria-label="Controles do carrossel">
              <button
                ref={rotationRef}
                type="button"
                className={styles.rotation}
                aria-label={autoPlay ? 'Pausar carrossel' : 'Reproduzir carrossel'}
                onClick={() => setAutoPlay((enabled) => !enabled)}
              >
                {autoPlay ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
              </button>
              <button type="button" className={styles.step} aria-label="Modalidade anterior" onClick={() => move(-1)}>
                <ChevronLeft aria-hidden="true" />
              </button>
              <div className={styles.choices} onKeyDown={onChoicesKeyDown}>
                {slides.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={index === active ? 'true' : undefined}
                    onClick={() => setActive(index)}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
              <button type="button" className={styles.step} aria-label="Próxima modalidade" onClick={() => move(1)}>
                <ChevronRight aria-hidden="true" />
              </button>
            </div>
          </div>
          <p className="sr-only" aria-live={isRotating ? 'off' : 'polite'}>
            {slide.name}, etapa {active + 1} de {slides.length}
          </p>
        </div>
        <div className={styles.separator}>
          <a className={styles.scrollLink} href="#quadras">Explorar quadras</a>
        </div>
      </div>
    </section>
  );
}
