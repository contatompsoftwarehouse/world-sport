import { useRef, type PointerEvent } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { Button } from '../Button/Button';
import { SectionHeading } from '../SectionHeading/SectionHeading';
import { buildWhatsappUrl, courtsContent } from '../../config/site';
import { useScrollStrip } from '../../hooks/useScrollStrip';
import styles from './Courts.module.scss';

export function Courts() {
  const { ref, canPrevious, canNext, scrollByPage } = useScrollStrip();
  const drag = useRef<{ pointerId: number; startX: number; scrollLeft: number } | null>(null);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || event.button !== 0 || (event.target as Element).closest('a')) return;
    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      scrollLeft: event.currentTarget.scrollLeft,
    };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const start = drag.current;
    if (!start || start.pointerId !== event.pointerId) return;

    const track = event.currentTarget;
    const distance = start.startX - event.clientX;

    if (!track.hasPointerCapture(event.pointerId)) {
      if (Math.abs(distance) < 5) return;
      track.setPointerCapture(event.pointerId);
      track.dataset.dragging = 'true';
    }

    track.scrollLeft = start.scrollLeft + distance;
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    drag.current = null;
    delete event.currentTarget.dataset.dragging;
  };

  return (
    <section id="quadras" className={styles.section} aria-labelledby="courts-title">
      <div className={styles.container}>
        <SectionHeading id="courts-title" {...courtsContent} centered />
        <div
          ref={ref}
          className={styles.track}
          role="group"
          aria-label="Quadras disponíveis"
          tabIndex={0}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
          onPointerLeave={(event) => {
            if (!event.currentTarget.hasPointerCapture(event.pointerId)) endDrag(event);
          }}
        >
          <ul className={styles.cards}>
            {courtsContent.courts.map((court) => (
              <li key={court.id}>
                <article id={court.id} className={styles.card}>
                  <img src={court.photo} alt="" loading="lazy" decoding="async" draggable={false} />
                  <div className={styles.body}>
                    <h3>{court.name}</h3>
                    <p>{court.description}</p>
                    <Button
                      variant="secondary"
                      compact
                      href={buildWhatsappUrl(`Olá! Gostaria de consultar os horários disponíveis para jogar ${court.name.toLocaleLowerCase('pt-BR')} no World Sport.`)}
                      external
                      icon={<MessageCircle aria-hidden="true" />}
                    >
                      Consultar horários<span className="sr-only"> de {court.name}</span>
                    </Button>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.controls} role="group" aria-label="Navegar pelas quadras">
          <button type="button" aria-label="Quadras anteriores" aria-disabled={!canPrevious} onClick={() => canPrevious && scrollByPage(-1)}>
            <ChevronLeft aria-hidden="true" />
          </button>
          <button type="button" aria-label="Próximas quadras" aria-disabled={!canNext} onClick={() => canNext && scrollByPage(1)}>
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
