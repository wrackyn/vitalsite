const products = [
  {
    id: 1,
    name: "Produto 01",
    category: "bem-estar",
    price: 34.90,
    image: "https://images.unsplash.com/photo-1550069152-e46c8ab27393?w=700&h=700&fit=crop&q=85",
    description: "Explore os detalhes deste produto. Informação genérica de demonstração."
  },
  {
    id: 2,
    name: "Produto 02",
    category: "nutricao",
    price: 49.90,
    image: "https://images.unsplash.com/photo-1704650311190-7eeb9c4f6e11?w=700&h=700&fit=crop&q=85",
    description: "Descubra mais informações sobre este produto de demonstração."
  },
  {
    id: 3,
    name: "Produto 03",
    category: "performance",
    price: 29.90,
    image: "https://images.unsplash.com/photo-1564278453360-c65eda0a200e?w=700&h=700&fit=crop&q=85",
    description: "Informação do produto disponível em breve. Conteúdo ilustrativo."
  },
  {
    id: 4,
    name: "Produto 04",
    category: "bem-estar",
    price: 39.90,
    image: "https://images.unsplash.com/photo-1697273245376-08db19a03dc0?w=700&h=700&fit=crop&q=85",
    description: "Explore os detalhes deste produto. Demonstração apenas."
  },
  {
    id: 5,
    name: "Produto 05",
    category: "nutricao",
    price: 54.90,
    image: "https://images.unsplash.com/photo-1693996045300-521e9d08cabc?w=700&h=700&fit=crop&q=85",
    description: "Produto de demonstração. Descubra mais informações."
  },
  {
    id: 6,
    name: "Produto 06",
    category: "performance",
    price: 27.90,
    image: "https://images.unsplash.com/photo-1701056035611-a12cd8a78361?w=700&h=700&fit=crop&q=85",
    description: "Informação genérica. Website de demonstração."
  },
  {
    id: 7,
    name: "Produto 07",
    category: "bem-estar",
    price: 42.90,
    image: "https://images.unsplash.com/photo-1550069152-e46c8ab27393?w=700&h=700&fit=crop&q=85&sat=-30",
    description: "Explore os detalhes. Conteúdo ilustrativo."
  },
  {
    id: 8,
    name: "Produto 08",
    category: "nutricao",
    price: 47.90,
    image: "https://images.unsplash.com/photo-1704650311190-7eeb9c4f6e11?w=700&h=700&fit=crop&q=85&sat=-40",
    description: "Descubra mais informações sobre este produto."
  },
  {
    id: 9,
    name: "Produto 09",
    category: "performance",
    price: 31.90,
    image: "https://images.unsplash.com/photo-1564278453360-c65eda0a200e?w=700&h=700&fit=crop&q=85&sat=-20",
    description: "Produto de demonstração. Informação disponível em breve."
  },
  {
    id: 10,
    name: "Produto 10",
    category: "bem-estar",
    price: 36.90,
    image: "https://images.unsplash.com/photo-1697273245376-08db19a03dc0?w=700&h=700&fit=crop&q=85&sat=-25",
    description: "Explore os detalhes deste produto genérico."
  },
  {
    id: 11,
    name: "Produto 11",
    category: "nutricao",
    price: 52.90,
    image: "https://images.unsplash.com/photo-1693996045300-521e9d08cabc?w=700&h=700&fit=crop&q=85&sat=-15",
    description: "Informação ilustrativa. Website de demonstração."
  },
  {
    id: 12,
    name: "Produto 12",
    category: "performance",
    price: 28.90,
    image: "https://images.unsplash.com/photo-1701056035611-a12cd8a78361?w=700&h=700&fit=crop&q=85&sat=-30",
    description: "Descubra mais. Conteúdo exclusivamente de demonstração."
  }
];

function formatPrice(price) {
  return price.toFixed(2).replace('.', ',') + ' €';
}

function getCategoryLabel(cat) {
  const map = {
    'bem-estar': 'Bem-Estar Masculino',
    'nutricao': 'Nutrição Desportiva',
    'performance': 'Produtos de Performance'
  };
  return map[cat] || cat;
}
