export const company = {
  name: 'Lucas Menezes Corretor Imobiliário',
  rating: 5.0,
  ratingCount: 29,
  type: 'Corretor de imóveis',
  address: 'R. Quebra Quilos - Centro, Campina Grande - PB, 58400-208',
  extraLocation: 'Centro, Campina Grande - PB',
  status: 'Fechado (abre às 9h)',
  phoneDisplay: '(83) 99942-5167',
  phoneDigitsBR: '5583999425167',
  phoneDigitsLocal: '83999425167',
} as const

export type Property = {
  id: string
  title: string
  price: string
  location: string
  imageUrl: string
  tags: string[]
}

export const featuredProperties: Property[] = [
  {
    id: 'ap-centro-1',
    title: 'Apartamento moderno no Centro',
    price: 'R$ 420.000',
    location: 'Centro • Campina Grande - PB',
    imageUrl:
      'https://images.unsplash.com/photo-1560185127-6ed189bf02a4?auto=format&fit=crop&w=1600&q=80',
    tags: ['2 quartos', '1 suíte', 'Vaga'],
  },
  {
    id: 'casa-cond-1',
    title: 'Casa em condomínio com área gourmet',
    price: 'R$ 780.000',
    location: 'Catolé • Campina Grande - PB',
    imageUrl:
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1600&q=80',
    tags: ['3 quartos', 'Piscina', 'Condomínio'],
  },
  {
    id: 'studio-1',
    title: 'Studio para investir (alta liquidez)',
    price: 'R$ 265.000',
    location: 'Bodocongó • Campina Grande - PB',
    imageUrl:
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80',
    tags: ['Compacto', 'Aluguel', 'Novo'],
  },
  {
    id: 'cobertura-1',
    title: 'Cobertura com vista panorâmica',
    price: 'R$ 1.150.000',
    location: 'Alto Branco • Campina Grande - PB',
    imageUrl:
      'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1600&q=80',
    tags: ['Vista', 'Terraço', 'Premium'],
  },
  {
    id: 'terreno-1',
    title: 'Terreno plano para construir',
    price: 'R$ 190.000',
    location: 'Universitário • Campina Grande - PB',
    imageUrl:
      'https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?auto=format&fit=crop&w=1600&q=80',
    tags: ['Documentação', 'Pronto', 'Boa metragem'],
  },
]

export type Review = {
  id: string
  name: string
  place: string
  text: string
}

export const reviews: Review[] = [
  {
    id: 'r1',
    name: 'Mariana S.',
    place: 'Centro',
    text: 'Atendimento impecável do começo ao fim. O Lucas trouxe opções certeiras e negociou com muita transparência.',
  },
  {
    id: 'r2',
    name: 'Rafael A.',
    place: 'Catolé',
    text: 'Agilidade e segurança jurídica. A documentação foi toda orientada e o processo fluiu sem sustos.',
  },
  {
    id: 'r3',
    name: 'Patrícia M.',
    place: 'Alto Branco',
    text: 'Senti confiança desde o primeiro contato. Recomendo para quem busca uma experiência premium e objetiva.',
  },
  {
    id: 'r4',
    name: 'João P.',
    place: 'Bodocongó',
    text: 'Excelente conhecimento da região. Encontramos o imóvel ideal no tempo certo e com ótima negociação.',
  },
  {
    id: 'r5',
    name: 'Bruna L.',
    place: 'Universitário',
    text: 'Comunicação clara, rapidez nas respostas e total atenção aos detalhes. Voltaria a fechar negócio com certeza.',
  },
  {
    id: 'r6',
    name: 'Carlos E.',
    place: 'Campina Grande',
    text: 'Profissionalismo e seriedade. O Lucas entende exatamente o que o cliente precisa e entrega resultado.',
  },
]
