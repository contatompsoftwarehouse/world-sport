import { Clock3, MapPin, MessageCircle } from 'lucide-react';
import { Logo } from '../Logo/Logo';
import { courtsContent, footerContent, locationContent, navItems, venueDetails } from '../../config/site';
import styles from './Footer.module.scss';

const footerLinks = [...navItems, { label: 'Dúvidas frequentes', href: '#faq' }];
const [address, whatsapp] = locationContent.contacts;

const socialLinks = [
  {
    label: 'WhatsApp',
    href: whatsapp.href,
    icon: <MessageCircle aria-hidden="true" />,
  },
  {
    label: 'Instagram',
    href: footerContent.socialProfiles.instagram,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: footerContent.socialProfiles.facebook,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M14 22v-8h3l.5-4H14V8c0-1 .3-2 2-2h2V2.3C17.2 2.1 16.1 2 15 2c-3.1 0-5 1.9-5 5.4V10H7v4h3v8z" />
      </svg>
    ),
  },
].filter(({ href }) => Boolean(href));

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Logo />
            <p>{footerContent.description}</p>
            <ul className={styles.socials} aria-label="Redes sociais e WhatsApp">
              {socialLinks.map(({ label, href, icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`World Sport no ${label} (abre em uma nova aba)`}>
                    {icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Páginas do rodapé">
            <h2 className={styles.title}>{footerContent.navTitle}</h2>
            <ul className={styles.list}>
              {footerLinks.map(({ href, label }) => (
                <li key={href}><a href={href}>{label}</a></li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Modalidades">
            <h2 className={styles.title}>Modalidades</h2>
            <ul className={styles.list}>
              {courtsContent.courts.map(({ id, name }) => (
                <li key={id}><a href={`#${id}`}>{name}</a></li>
              ))}
            </ul>
          </nav>

          <div className={styles.visit}>
            <h2 className={styles.title}>{footerContent.contactTitle}</h2>
            <ul className={styles.contactList}>
              <li>
                <MapPin aria-hidden="true" />
                <a href={address.href} target="_blank" rel="noopener noreferrer">
                  <strong>{address.value}</strong>
                  <span>{address.detail}</span>
                  <span className="sr-only"> (abre a rota em uma nova aba)</span>
                </a>
              </li>
              <li>
                <Clock3 aria-hidden="true" />
                <div>
                  <strong>{venueDetails.openingDays}</strong>
                  <span>Dias de funcionamento</span>
                </div>
              </li>
              <li>
                <MessageCircle aria-hidden="true" />
                <a href={whatsapp.href} target="_blank" rel="noopener noreferrer">
                  <strong>{whatsapp.value}</strong>
                  <span>{whatsapp.detail} pelo WhatsApp</span>
                  <span className="sr-only"> (abre em uma nova aba)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} {footerContent.rights}</p>
          <a href="#inicio">{footerContent.backToTop}</a>
        </div>
      </div>
    </footer>
  );
}
