import { ChevronDown, MessageCircle } from 'lucide-react';
import sandPhoto from '../../assets/cta-areia.jpg';
import courtPhoto from '../../assets/cta-quadra.jpg';
import { buildWhatsappUrl, courtsContent, locationContent, venueDetails, whatsappUrl } from '../../config/site';
import { Button } from '../Button/Button';
import styles from './Faq.module.scss';

const modalities = new Intl.ListFormat('pt-BR').format(
  courtsContent.courts.map(({ name }) => name.toLocaleLowerCase('pt-BR')),
);
const [address] = locationContent.contacts;
const pricingUrl = buildWhatsappUrl('Olá! Gostaria de consultar os valores de locação das quadras do World Sport.');
const contactUrl = buildWhatsappUrl('Olá! Tenho uma dúvida sobre o World Sport. Podem me ajudar?');

const questions = [
  {
    question: 'Como faço para reservar uma quadra?',
    answer: (
      <>
        <a href={whatsappUrl}>Chame a gente pelo WhatsApp</a> e informe a modalidade, o dia e o horário de sua preferência.
        A equipe confirma a disponibilidade na conversa.
      </>
    ),
  },
  {
    question: 'Quais modalidades estão disponíveis?',
    answer: <>Você pode jogar {modalities}. <a href="#quadras">Conheça as quadras</a>.</>,
  },
  {
    question: 'Quais são os dias de funcionamento?',
    answer: `O World Sport abre de ${venueDetails.openingDays.toLocaleLowerCase('pt-BR')}. Consulte os horários disponíveis antes de reservar.`,
  },
  {
    question: 'Qual é o valor da locação?',
    answer: (
      <>
        <a href={pricingUrl}>Consulte os valores pelo WhatsApp</a> e informe a modalidade e o horário desejados.
      </>
    ),
  },
  {
    question: 'Onde fica o World Sport?',
    answer: (
      <>
        Estamos na {address.value}, {address.detail}. <a href={locationContent.directionsUrl}>Veja a rota no Google Maps</a>.
      </>
    ),
  },
];

export function Faq() {
  return (
    <section id="faq" className={styles.section} aria-labelledby="faq-title">
      <div className={styles.inner}>
        <div className={styles.intro}>
          <h2 id="faq-title" className={styles.title}>Dúvidas frequentes</h2>
          <div className={styles.photos} aria-hidden="true">
            <img src={courtPhoto} alt="" width={640} height={960} loading="lazy" decoding="async" />
            <img src={sandPhoto} alt="" width={640} height={960} loading="lazy" decoding="async" />
          </div>
        </div>
        <div className={styles.questions}>
          {questions.map(({ question, answer }) => (
            <details key={question} className={styles.item} name="world-sport-faq">
              <summary className={styles.question}>
                {question}
                <span className={styles.icon} aria-hidden="true"><ChevronDown /></span>
              </summary>
              <p className={styles.answer}>{answer}</p>
            </details>
          ))}
        </div>
        <div className={styles.support}>
          <h3>Não encontrou a resposta?</h3>
          <Button href={contactUrl} external icon={<MessageCircle aria-hidden="true" />}>
            Falar no WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
