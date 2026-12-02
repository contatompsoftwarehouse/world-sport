import { MessageCircle } from 'lucide-react';
import actionPhoto from '../../assets/cta-reserva.jpg';
import mobilePhoto from '../../assets/cta-reserva-mobile.jpg';
import { Button } from '../Button/Button';
import { whatsappUrl } from '../../config/site';
import styles from './CtaBanner.module.scss';

export function CtaBanner() {
  return (
    <section className={styles.section} aria-labelledby="booking-title">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <h2 id="booking-title" className={styles.title}>
            Marque o <em>próximo jogo.</em>
          </h2>
          <p className={styles.description}>Escolha sua modalidade e consulte os horários disponíveis.</p>
          <Button href={whatsappUrl} variant="dark" external icon={<MessageCircle aria-hidden="true" />}>
            Reservar pelo WhatsApp
          </Button>
        </div>
      </div>
      <picture className={styles.visual}>
        <source media="(max-width: 899px)" srcSet={mobilePhoto} />
        <img className={styles.photo} src={actionPhoto} alt="" width={1440} height={960} loading="lazy" decoding="async" />
      </picture>
    </section>
  );
}
