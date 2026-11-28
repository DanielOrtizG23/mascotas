export const speciesList = ['perros', 'gatos'] as const;

export type Species = (typeof speciesList)[number];

export const categoryList = ['alimento', 'premios', 'arena'] as const;

export type Category = (typeof categoryList)[number];

export const categoryInfo: Record<Category, { label: string; description: string }> = {
  alimento: { label: 'Alimento', description: 'Croquetas y fórmulas completas para cada etapa de vida.' },
  premios: { label: 'Premios', description: 'Snacks dentales y premios para recompensar a tu perro.' },
  arena: { label: 'Arena', description: 'Arena aglomerante y de alta absorción para tu gato.' },
};

/** Categorías que se muestran en la sección de cada mascota. */
export const speciesCategories: Record<Species, Category[]> = {
  perros: ['alimento', 'premios'],
  gatos: ['alimento', 'arena'],
};

/** Margen de ganancia sobre el costo de referencia. Cambiarlo aquí aplica a todo el catálogo. */
export const marginRate = 0.3;

/** Precio de venta: costo + margen, redondeado a múltiplos de 100 COP. */
export const priceWithMargin = (cost: number): number => Math.ceil(Math.round(cost * (1 + marginRate)) / 100) * 100;

export interface Product {
  slug: string;
  name: string;
  species: Species;
  category: Category;
  weight: string;
  /** Costo de referencia en COP (sin margen). */
  cost: number;
  /** Precio de venta en la moneda definida en `site.currency`, calculado con `priceWithMargin`. */
  price: number;
  image: string;
  shortDescription: string;
  description: string;
  benefits: string[];
  featured?: boolean;
}

export const speciesInfo: Record<Species, { label: string; title: string; description: string }> = {
  perros: {
    label: 'Perros',
    title: 'Alimento para perros',
    description: 'Fórmulas pensadas para cada etapa y tamaño de tu perro.',
  },
  gatos: {
    label: 'Gatos',
    title: 'Alimento para gatos',
    description: 'Nutrición balanceada para gatitos, gatos adultos y esterilizados.',
  },
};

type ProductInput = Omit<Product, 'price' | 'image'>;

const productInputs: ProductInput[] = [
  {
    slug: 'royal-canin-perro-adulto-3kg',
    name: 'Royal Canin Perro Adulto',
    species: 'perros',
    category: 'alimento',
    weight: '3 kg',
    cost: 38000,
    shortDescription: 'Fórmula completa para perros adultos, con nutrición específica por tamaño.',
    description:
      'Croquetas balanceadas con proteína de alta digestibilidad, fibra para un tránsito saludable y omega 3 para una piel y pelaje brillantes.',
    benefits: ['Proteína de alta digestibilidad', 'Omega 3 para piel y pelaje', 'Fibra para un buen tránsito'],
    featured: true,
  },
  {
    slug: 'pro-plan-perro-adulto-3kg',
    name: 'Pro Plan Perro Adulto',
    species: 'perros',
    category: 'alimento',
    weight: '3 kg',
    cost: 32000,
    shortDescription: 'Alimento premium con proteína real para perros adultos activos.',
    description:
      'Fórmula con proteína animal como primer ingrediente, probióticos para la digestión y antioxidantes para el sistema inmune.',
    benefits: ['Proteína animal como primer ingrediente', 'Probióticos para la digestión', 'Antioxidantes para defensas'],
  },
  {
    slug: 'nupec-perro-adulto-3kg',
    name: 'Nupec Perro Adulto',
    species: 'perros',
    category: 'alimento',
    weight: '3 kg',
    cost: 28000,
    shortDescription: 'Croquetas económicas y completas para el día a día.',
    description:
      'Alimento completo y balanceado para perros adultos, con vitaminas y minerales esenciales para una dieta diaria sin complicaciones.',
    benefits: ['Nutrición completa diaria', 'Vitaminas y minerales esenciales', 'Excelente relación calidad precio'],
  },
  {
    slug: 'dreambone-dental-mini-8und',
    name: 'Snack dental DreamBone Mini',
    species: 'perros',
    category: 'premios',
    weight: '8 unidades',
    cost: 17900,
    shortDescription: 'Premio masticable dental con pollo y vegetales, sin cuero crudo.',
    description:
      'Snacks masticables con pollo real y vegetales que ayudan a mantener el aliento fresco y los dientes limpios mientras tu perro se divierte.',
    benefits: ['Cuida la salud dental', 'Pollo real y vegetales', 'Sin cuero crudo'],
    featured: true,
  },
  {
    slug: 'softy-dental-bites-200g',
    name: 'Softy Dental Bites',
    species: 'perros',
    category: 'premios',
    weight: '200 g',
    cost: 19900,
    shortDescription: 'Bocados dentales suaves para premiar sin esfuerzo.',
    description:
      'Bocados dentales de textura suave, ideales para premiar en el entrenamiento y para perros que prefieren masticar sin esfuerzo.',
    benefits: ['Textura suave', 'Ideal para entrenamiento', 'Apoya la higiene dental'],
  },
  {
    slug: 'pelota-de-huesos-perro',
    name: 'Pelota de huesos premio',
    species: 'perros',
    category: 'premios',
    weight: '1 unidad',
    cost: 29900,
    shortDescription: 'Premio duradero en forma de pelota para masticar por más tiempo.',
    description:
      'Premio en forma de pelota para mantener a tu perro entretenido y ayudar a reducir la ansiedad al masticar.',
    benefits: ['Masticación prolongada', 'Entretenimiento', 'Forma fácil de sostener'],
  },
  {
    slug: 'royal-canin-gato-adulto-2kg',
    name: 'Royal Canin Gato Adulto',
    species: 'gatos',
    category: 'alimento',
    weight: '2 kg',
    cost: 38000,
    shortDescription: 'Alimento completo para gatos adultos y esterilizados.',
    description:
      'Croquetas con taurina para la salud del corazón y la visión, y un contenido controlado de calorías para mantener el peso ideal.',
    benefits: ['Taurina para corazón y visión', 'Control de peso', 'Apto para gatos esterilizados'],
    featured: true,
  },
  {
    slug: 'hills-gato-adulto-1-5kg',
    name: "Hill's Gato Adulto",
    species: 'gatos',
    category: 'alimento',
    weight: '1.5 kg',
    cost: 40000,
    shortDescription: 'Nutrición veterinaria para gatos adultos con digestión sensible.',
    description:
      'Fórmula formulada con respaldo veterinario, con fibra prebiótica y ácidos grasos para una digestión suave y un pelaje sano.',
    benefits: ['Fórmula con respaldo veterinario', 'Fibra prebiótica', 'Pelaje sano'],
  },
  {
    slug: 'pro-plan-gato-adulto-1-5kg',
    name: 'Pro Plan Gato Adulto',
    species: 'gatos',
    category: 'alimento',
    weight: '1.5 kg',
    cost: 32000,
    shortDescription: 'Croquetas con proteína animal para gatos adultos.',
    description:
      'Alimento con proteína animal como primer ingrediente y probióticos para una digestión saludable en gatos adultos.',
    benefits: ['Proteína animal', 'Probióticos para la digestión', 'Pelaje brillante'],
  },
  {
    slug: 'arena-petys-bentonita-10kg',
    name: 'Arena aglomerante Petys',
    species: 'gatos',
    category: 'arena',
    weight: '10 kg',
    cost: 34900,
    shortDescription: 'Arena de bentonita de alto poder aglomerante y control de olores.',
    description:
      'Arena de bentonita que forma grumos firmes para una limpieza rápida y ayuda a controlar los olores de la caja de arena.',
    benefits: ['Alto poder aglomerante', 'Control de olores', 'Limpieza rápida'],
    featured: true,
  },
  {
    slug: 'arena-foficat-5kg',
    name: 'Arena Foficat',
    species: 'gatos',
    category: 'arena',
    weight: '5 kg',
    cost: 19900,
    shortDescription: 'Arena económica de fácil limpieza para el día a día.',
    description:
      'Arena aglomerante de tamaño práctico, con buena absorción y una opción accesible para mantener la caja de arena limpia.',
    benefits: ['Buena absorción', 'Opción económica', 'Fácil de recoger'],
  },
];

export const products: Product[] = productInputs.map((input) => ({
  ...input,
  price: priceWithMargin(input.cost),
  image: `/images/${input.species}-${input.category}.svg`,
}));
