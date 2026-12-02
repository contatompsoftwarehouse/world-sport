# World Sport

Vitrine de um espaço esportivo no bairro São Lucas, em Belo Horizonte. Apresenta as modalidades, a locação de quadras, a galeria e a localização. Os botões de reserva abrem o WhatsApp com uma mensagem pronta. Nos cards, a mensagem inclui a modalidade escolhida.

## Desenvolvimento

```sh
npm install
npm run dev
npm run build
```

O site usa React, TypeScript, Vite, SCSS Modules e Lucide. O build de produção é gerado em `dist/`.

## Design system

| Elemento | Aplicação |
| --- | --- |
| Grafite `#111619` | Navegação, abertura, serviços e rodapé |
| Verde-lima `#D5FA48` | Ações de reserva, ênfase e foco em fundos escuros |
| Branco `#FFFFFF` e marfim `#F4F5EE` | Cards, galeria e localização |
| Verde-escuro `#315C2E` | Rótulos de seção e foco em superfícies claras |
| Barlow Condensed 800 | Títulos e marca. Itálico na frase de abertura |
| Inter 400, 600 e 700 | Texto, navegação e botões |
| Raios de 6, 12 e 18 px | Ações, cards e superfícies maiores |
| Margens de 16 a 72 px | Alinhamento fluido em contêiner de até 1260 px |

Os tokens ficam em `src/styles/tokens.scss`. Os mixins de contêiner, seções e superfícies ficam em `src/styles/mixins.scss`. Use `Button` para links com aparência de ação e `SectionHeading` para cabeçalhos de seção. O foco visível e a preferência por movimento reduzido são tratados nos estilos globais.

## Conteúdo

Atualize o endereço, o número de WhatsApp e os textos em `src/config/site.ts`. O número atual é provisório. As imagens locais foram geradas para ilustrar a prática esportiva. Substitua-as por fotos do World Sport quando estiverem disponíveis e revise as legendas e os textos alternativos.
