import arena from '../assets/arena.jpg';
import arenaMobile from '../assets/arena-mobile.jpg';
import futsal from '../assets/futsal.jpg';
import volei from '../assets/volei.jpg';
import basquete from '../assets/basquete.jpg';
import beachTennis from '../assets/beach-tennis.jpg';
import futevolei from '../assets/futevolei.jpg';
import grupo from '../assets/grupo.jpg';
import heroVolei from '../assets/hero-volei.jpg';
import heroVoleiMobile from '../assets/hero-volei-mobile.jpg';
import heroBasquete from '../assets/hero-basquete.jpg';
import heroBasqueteMobile from '../assets/hero-basquete-mobile.jpg';

const WHATSAPP_DISPLAY = '(31) 99999-0000';
const WHATSAPP_NUMBER = `55${WHATSAPP_DISPLAY.replace(/\D/g, '')}`;
const NEIGHBORHOOD = 'São Lucas';
const ADDRESS_FULL = `Rua Oriental, 59 - ${NEIGHBORHOOD}, Belo Horizonte - MG`;

export const buildWhatsappUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const whatsappUrl = buildWhatsappUrl('Olá! Gostaria de reservar uma quadra no World Sport.');

export const navItems = [
  { label: 'Início', href: '#inicio' },
  { label: 'Quadras', href: '#quadras' },
  { label: 'Estrutura', href: '#estrutura' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Localização', href: '#localizacao' },
] as const;

const photos = {
  arena: { src: arena, alt: 'Quadra coberta com piso azul e gol de futsal' },
  futsal: { src: futsal, alt: 'Jogador com a bola em uma quadra de futsal' },
  volei: { src: volei, alt: 'Jogadores saltam junto à rede de vôlei' },
  basquete: { src: basquete, alt: 'Bola de basquete próxima à cesta' },
  grupo: { src: grupo, alt: 'Amigos reunidos antes de uma partida' },
};

const courts = {
  'beach-tennis': {
    id: 'beach-tennis',
    name: 'Beach tennis',
    description: 'Junte a dupla para treinos e partidas na areia.',
    photo: beachTennis,
  },
  futevolei: {
    id: 'futevolei',
    name: 'Futevôlei',
    description: 'Jogue na areia e pratique seus toques e cabeceios.',
    photo: futevolei,
  },
  volei: {
    id: 'volei',
    name: 'Vôlei',
    description: 'Junte sua equipe para treinos e partidas na rede.',
    photo: photos.volei.src,
  },
  futsal: {
    id: 'futsal',
    name: 'Futsal',
    description: 'Marque um treino ou aquela partida com os amigos.',
    photo: photos.futsal.src,
  },
  basquete: {
    id: 'basquete',
    name: 'Basquete',
    description: 'Treine seus arremessos ou jogue com a turma.',
    photo: photos.basquete.src,
  },
} as const;

export const courtsContent = {
  title: 'Qual é o seu jogo?',
  description: 'Escolha a modalidade e consulte os horários disponíveis pelo WhatsApp.',
  courts: Object.values(courts),
} as const;

export const venueDetails: { openingDays: string; courtCount: number | null } = {
  openingDays: 'Terça a domingo',
  courtCount: 5,
};

const heroSlides = {
  futsal: {
    titleStart: 'O jogo',
    titleHighlight: 'começa aqui.',
    description: 'Reúna o time e reserve seu horário para jogar futsal no World Sport.',
    photo: photos.arena.src,
    mobilePhoto: arenaMobile,
  },
  volei: {
    titleStart: 'O jogo',
    titleHighlight: 'é na rede.',
    description: 'Combine o próximo treino ou marque uma partida de vôlei com a sua equipe.',
    photo: heroVolei,
    mobilePhoto: heroVoleiMobile,
  },
  basquete: {
    titleStart: 'A próxima',
    titleHighlight: 'cesta é sua.',
    description: 'Treine seus arremessos ou reúna a turma para uma partida de basquete.',
    photo: heroBasquete,
    mobilePhoto: heroBasqueteMobile,
  },
};

export const heroContent = {
  slides: [courts.futsal, courts.volei, courts.basquete].map(({ id, name }) => ({ id, name, ...heroSlides[id] })),
};

export const structureContent = {
  title: 'Um espaço para jogar junto.',
  description: 'Das peladas entre amigos aos treinos em equipe, encontre espaço para colocar o jogo na agenda.',
  photo: photos.grupo,
  services: [
    { id: 'locacao', title: 'Locação de quadras', description: 'Escolha a modalidade e consulte os horários para o seu grupo.' },
    { id: 'treinos', title: 'Treinos e partidas', description: 'Organize treinos e jogos na areia ou na quadra, conforme a modalidade.' },
    { id: 'grupos', title: 'Encontros esportivos', description: 'Combine um jogo com os amigos ou reúna sua equipe.' },
  ],
} as const;

export const galleryContent = {
  title: 'O esporte em cena.',
  items: [
    { id: 'arena', ...photos.arena },
    { id: 'volei', ...photos.volei },
    { id: 'grupo', ...photos.grupo },
    { id: 'futsal', ...photos.futsal },
    { id: 'basquete', ...photos.basquete },
  ],
  lightbox: {
    label: 'Galeria de imagens',
    close: 'Fechar',
    previous: 'Imagem anterior',
    next: 'Próxima imagem',
  },
} as const;

export type GalleryItem = (typeof galleryContent.items)[number];

const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS_FULL)}`;

export const locationContent = {
  neighborhood: NEIGHBORHOOD,
  fullAddress: ADDRESS_FULL,
  title: 'Encontre o World Sport.',
  description: `Estamos no bairro ${NEIGHBORHOOD}, em Belo Horizonte.`,
  mapTitle: 'Mapa com a localização do World Sport',
  mapEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS_FULL)}&output=embed`,
  directionsUrl,
  directionsCta: 'Como chegar',
  contacts: [
    {
      id: 'address',
      label: 'Endereço',
      value: 'Rua Oriental, 59',
      detail: `${NEIGHBORHOOD}, Belo Horizonte - MG`,
      href: directionsUrl,
      external: true,
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      value: WHATSAPP_DISPLAY,
      detail: 'Reservas e informações',
      href: whatsappUrl,
      external: true,
    },
  ],
} as const;

export const footerContent = {
  description: 'Cinco quadras para treinos e partidas em Belo Horizonte.',
  navTitle: 'Navegação',
  contactTitle: 'Contato',
  socialProfiles: {
    instagram: '',
    facebook: '',
  },
  backToTop: 'Voltar ao topo',
  rights: 'World Sport. Todos os direitos reservados.',
};
