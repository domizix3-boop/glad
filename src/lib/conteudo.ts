/** Todos os textos e dados do site ficam aqui: é o primeiro arquivo a editar para mudar conteúdo. */
export const TELEFONE = '5521999437993';
export const TELEFONE_FMT = '+55 21 99943-7993';

export const whatsapp = (mensagem: string) => `https://wa.me/${TELEFONE}?text=${encodeURIComponent(mensagem)}`;
export const MENSAGEM_PADRAO = 'Oi, Gladys! Vi o seu site e quero conversar sobre a organização da minha casa.';

export const NOTA = '5,0';
export const AVALIACOES = '56 avaliações';

export const menu = [
  { id: 'sobre', nome: 'A Gladys e a equipe' },
  { id: 'ambientes', nome: 'Ambientes' },
  { id: 'como-funciona', nome: 'Como funciona' },
  { id: 'depoimentos', nome: 'Depoimentos' },
  { id: 'contato', nome: 'Contato' },
];

export type Ambiente = { id: string; titulo: string; texto: string; foto: string; alt: string; posicao?: string };

/** Os três primeiros são cômodos; os dois últimos, momentos da vida. */
export const ambientes: Ambiente[] = [
  {
    id: 'closet',
    titulo: 'Quarto de casal e closets',
    texto: 'Roupas, sapatos e acessórios à vista, cada coisa no seu lugar.',
    foto: 'closet',
    alt: 'Closet claro com camisas no varão, caixas e bolsas nas prateleiras',
  },
  {
    id: 'escritorio',
    titulo: 'Escritório e documentos',
    texto: 'Papéis que se acham na hora e uma mesa livre para trabalhar.',
    foto: 'escritorio',
    alt: 'Mesa de trabalho de madeira clara, quase vazia, ao lado da janela',
  },
  {
    id: 'banheiro',
    titulo: 'Banheiros',
    texto: 'Bancada limpa, toalhas dobradas e o que é de uso diário à mão.',
    foto: 'banheiro',
    alt: 'Bancada de banheiro em madeira com toalhas dobradas e parede verde-sálvia',
  },
  {
    id: 'mudanca',
    titulo: 'Organização pós-mudança',
    texto: 'A equipe conduz a arrumação da casa nova, até a última caixa.',
    foto: 'mudanca',
    alt: 'Caixa de mudança fechada sobre um piso de madeira',
  },
  {
    id: 'desapego',
    titulo: 'Desapego e nova fase de vida',
    texto: 'Escolher o que fica, com calma e respeito pela sua história.',
    foto: 'desapego',
    alt: 'Mãos separando roupas dobradas em pilhas',
  },
];

export const horarios = ['Manhã', 'Tarde', 'Noite', 'Qualquer horário'];

export const passos = [
  { titulo: 'Conversa inicial', texto: 'Pelo WhatsApp, você conta como está o espaço e o que precisa.' },
  { titulo: 'Visita e diagnóstico', texto: 'O ambiente é visto de perto, junto com a rotina de quem mora ali.' },
  { titulo: 'Projeto em prática', texto: 'A equipe executa o projeto de organização do começo ao fim.' },
  { titulo: 'Entrega', texto: 'Você recebe o ambiente transformado. Se precisar, há acompanhamento de manutenção.' },
];

/** Depoimentos reais. `destaque` é sempre um trecho literal do texto. */
export const depoimentos = [
  {
    destaque: 'Agora existe um antes e um depois',
    texto:
      'Vou completar 60 anos e estou naquela fase em que menos é mais. A Gladys e sua equipe me ajudaram totalmente nesse processo. Agora existe um antes e um depois: antes, um sentimento de estagnação; depois, a vida fluindo novamente.',
  },
  {
    destaque: 'A energia ficou leve',
    texto:
      'Contratei para organizar o quarto de casal, o escritório e o banheiro. Achava que o problema eram os armários, mas com profissionais preparadas o ambiente se transforma — a energia ficou leve, foi muito além da organização.',
  },
  {
    destaque: 'Minha pós-mudança ficou muito mais tranquila',
    texto:
      'Foi excelente! Gladys é uma profissional exemplar, cuidadosa, respeitosa, e o time conduziu de forma brilhante — a organização da minha pós-mudança ficou muito mais tranquila.',
  },
  {
    destaque: 'Delicadeza, humanidade e cuidado com os detalhes',
    texto:
      'Gladys é referência no Rio de Janeiro como Personal Organizer. Sua delicadeza, humanidade e cuidado com os detalhes fazem toda a diferença.',
  },
  {
    destaque: 'Sem que o cliente perca sua identidade',
    texto:
      'Possui aquele equilíbrio entre o trabalho perfeito e a delicadeza — ao organizar a intimidade de cada um, imprime sua experiência sem que o cliente perca sua identidade.',
  },
];
