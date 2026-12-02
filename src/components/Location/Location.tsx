import { useState } from 'react';
import { CalendarDays, Check, Copy, MapPin, MessageCircle, Navigation } from 'lucide-react';
import { Button } from '../Button/Button';
import { SectionHeading } from '../SectionHeading/SectionHeading';
import { locationContent, venueDetails } from '../../config/site';
import styles from './Location.module.scss';

const [address, whatsapp] = locationContent.contacts;

export function Location() {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const copied = copyStatus === 'copied';

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(locationContent.fullAddress);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }
  };

  return (
    <section id="localizacao" className={styles.section} aria-labelledby="location-title">
      <div className={styles.container}>
        <SectionHeading id="location-title" {...locationContent} />

        <div className={styles.layout}>
          <div className={styles.panel}>
            <div className={styles.address}>
              <span className={styles.pin}><MapPin aria-hidden="true" /></span>
              <h3>{address.value}</h3>
              <p>{address.detail}</p>
            </div>

            <ul className={styles.details}>
              <li>
                <CalendarDays aria-hidden="true" />
                <div>
                  <span>Dias de funcionamento</span>
                  <strong>{venueDetails.openingDays}</strong>
                </div>
              </li>
              <li>
                <MessageCircle aria-hidden="true" />
                <a href={whatsapp.href} target="_blank" rel="noopener noreferrer">
                  <span>Reservas pelo WhatsApp</span>
                  <strong>{whatsapp.value}</strong>
                  <span className="sr-only"> (abre em uma nova aba)</span>
                </a>
              </li>
            </ul>

            <div>
              <div className={styles.actions}>
                <Button href={locationContent.directionsUrl} external icon={<Navigation aria-hidden="true" />}>
                  {locationContent.directionsCta}
                </Button>
                <button type="button" className={styles.copy} onClick={copyAddress}>
                  {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                  {copied ? 'Endereço copiado' : 'Copiar endereço'}
                </button>
              </div>
              <p role="status" className={copyStatus === 'error' ? styles.feedback : 'sr-only'}>
                {copied && 'O endereço foi copiado.'}
                {copyStatus === 'error' && 'A cópia falhou. Você pode selecionar o endereço acima.'}
              </p>
            </div>
          </div>

          <div className={styles.map}>
            <iframe
              className={styles.frame}
              src={locationContent.mapEmbedUrl}
              title={locationContent.mapTitle}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
