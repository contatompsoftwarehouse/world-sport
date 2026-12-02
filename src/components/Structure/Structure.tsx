import { CalendarDays, MessageCircle, Trophy, Users } from 'lucide-react';
import { Button } from '../Button/Button';
import { locationContent, structureContent, venueDetails, whatsappUrl } from '../../config/site';
import styles from './Structure.module.scss';

const icons = { locacao: CalendarDays, treinos: Trophy, grupos: Users } as const;

export function Structure() {
  const { title, description, services, photo } = structureContent;
  const { courtCount, openingDays } = venueDetails;

  return (
    <section id="estrutura" className={styles.section} aria-labelledby="structure-title">
      <div className={styles.container}>
        <div className={styles.intro}>
          <div>
            <h2 id="structure-title" className={styles.statement}>{title}</h2>
            <p className={styles.description}>{description}</p>
          </div>
          <ul className={styles.services}>
            {services.map((service) => {
              const Icon = icons[service.id];
              return (
                <li key={service.id}>
                  <Icon aria-hidden="true" />
                  <div>
                    <strong>{service.title}</strong>
                    <p>{service.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className={styles.banner}>
          <img className={styles.photo} src={photo.src} alt={photo.alt} width={1080} height={720} loading="lazy" decoding="async" />
          <div className={styles.booking}>
            <h3>Reserve sua quadra.</h3>
            <div>
              <p>Consulte os horários disponíveis.</p>
              <Button href={whatsappUrl} external icon={<MessageCircle aria-hidden="true" />}>
                Reservar pelo WhatsApp
              </Button>
            </div>
          </div>
          <dl className={styles.stats}>
            {courtCount !== null && (
              <div>
                <dt>{courtCount === 1 ? 'Quadra' : 'Quadras'}</dt>
                <dd className={styles.count}>{courtCount}</dd>
              </div>
            )}
            <div>
              <dt>Dias de jogo</dt>
              <dd>{openingDays}</dd>
            </div>
            <div>
              <dt>Belo Horizonte</dt>
              <dd>{locationContent.neighborhood}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
