export type Category =
  | 'Whisky'
  | 'Tequila'
  | 'Ron'
  | 'Vodka'
  | 'Champagne'
  | 'Licores'

export type ImageStyle = 'cutout' | 'photo'

export type Combo = {
  id: string
  name: string
  shortName: string
  categoryLabel: string
  volumeLabel: string
  price: number
  badge: string
  image: string
  objectPosition: string
  fit?: 'cover' | 'contain'
  whatsappName: string
}

export type Product = {
  id: string
  name: string
  category: Category
  volume: string
  volumeLabel: string
  price: number
  image: string
  imageStyle: ImageStyle
  objectPosition?: string
  vip?: boolean
  searchText: string
}

export const WHATSAPP_E164 = '593995410442'
export const WHATSAPP_DISPLAY = '+593 99 541 0442'
export const INSTAGRAM_URL = 'https://www.instagram.com/benditabotella_ec'
export const INSTAGRAM_HANDLE = '@benditabotella_ec'

export const CATEGORIES: Array<'Todos' | Category> = [
  'Todos',
  'Whisky',
  'Tequila',
  'Ron',
  'Vodka',
  'Champagne',
  'Licores',
]

export const COMBOS: Combo[] = [
  {
    id: 'promo-old-parr-3',
    name: '3 Old Parr 12',
    shortName: '3 Old Parr 12',
    categoryLabel: 'Whisky · 3 botellas',
    volumeLabel: '750 ml',
    price: 100,
    badge: 'Combo Especial',
    image: '/images/instagram/old-parr-12-750ml-3-bottles.jpg',
    objectPosition: '50% 28%',
    whatsappName: 'Combo 3 Old Parr 12 750 ml',
  },
  {
    id: 'promo-buchanans-deluxe-3',
    name: "3 Buchanan's Deluxe",
    shortName: "3 Buchanan's Deluxe",
    categoryLabel: 'Whisky · 3 botellas',
    volumeLabel: '750 ml',
    price: 125,
    badge: 'Ahorra $10',
    image: '/images/instagram/buchanans-deluxe-750ml-3-bottles.jpg',
    objectPosition: '50% 22%',
    whatsappName: "Combo 3 Buchanan's Deluxe 750 ml",
  },
  {
    id: 'promo-buchanans-pina-2',
    name: "2 Buchanan's Piña",
    shortName: "2 Buchanan's Piña",
    categoryLabel: 'Whisky · 2 botellas',
    volumeLabel: '750 ml',
    price: 105,
    badge: 'Ahorra $15',
    image: '/images/instagram/buchanans-pina-2-bottles.jpg',
    objectPosition: '50% 36%',
    whatsappName: "Combo 2 Buchanan's Piña 750 ml",
  },
  {
    id: 'promo-gran-malo-2',
    name: '2 Gran Malo Spicy Tamarindo',
    shortName: '2 Gran Malo',
    categoryLabel: 'Licor · 2 botellas',
    volumeLabel: 'Spicy Tamarindo',
    price: 45,
    badge: 'Combo Especial',
    image: '/images/instagram/gran-malo-spicy-tamarindo-2-bottles.jpg',
    objectPosition: '50% 36%',
    whatsappName: 'Combo 2 Gran Malo Spicy Tamarindo',
  },
  {
    id: 'promo-glenlivet-2',
    name: "2 The Glenlivet Founder's Reserve",
    shortName: '2 The Glenlivet',
    categoryLabel: 'Whisky · 2 botellas',
    volumeLabel: "Founder's Reserve",
    price: 80,
    badge: 'Ahorra $10',
    image: '/images/instagram/the-glenlivet-founders-reserve.jpg',
    objectPosition: '50% 22%',
    whatsappName: "Combo 2 The Glenlivet Founder's Reserve",
  },
  {
    id: 'promo-johnnie-black-3',
    name: '3 Johnnie Walker Black Label',
    shortName: '3 Johnnie Walker',
    categoryLabel: 'Whisky · 3 botellas',
    volumeLabel: 'Black Label 1 L',
    price: 125,
    badge: 'Ahorra $10',
    image: '/images/instagram/johnnie-walker-black-label-3-bottles.jpg',
    objectPosition: '50% 18%',
    whatsappName: 'Combo 3 Johnnie Walker Black Label 1 L',
  },
]

function product(
  partial: Omit<Product, 'searchText' | 'volumeLabel'> & { volumeLabel?: string },
): Product {
  const volumeLabel =
    partial.volumeLabel ??
    (partial.volume === '1L' ? '1 L' : partial.volume.replace('ml', ' ml'))
  return {
    ...partial,
    volumeLabel,
    searchText: `${partial.name} ${partial.category} ${volumeLabel} ${partial.volume}`
      .normalize('NFD')
      .replace(/\p{M}/gu, '')
      .toLowerCase(),
  }
}

export const PRODUCTS: Product[] = [
  product({
    id: 'buchanans-master-1l',
    name: "Buchanan's Master",
    category: 'Whisky',
    volume: '1L',
    price: 75,
    image: '/images/bottles/buchanans-master.png',
    imageStyle: 'cutout',
  }),
  product({
    id: 'johnnie-walker-gold-1l',
    name: 'Johnnie Walker Gold',
    category: 'Whisky',
    volume: '1L',
    price: 90,
    image: '/images/bottles/johnnie-walker-gold-1l.png',
    imageStyle: 'cutout',
  }),
  product({
    id: 'johnnie-walker-xr-21-750ml',
    name: 'Johnnie Walker XR 21',
    category: 'Whisky',
    volume: '750ml',
    price: 175,
    image: '/images/bottles/johnnie-walker-xr-21-750ml.png',
    imageStyle: 'cutout',
  }),
  product({
    id: 'chivas-regal-12-700ml',
    name: 'Chivas Regal 12',
    category: 'Whisky',
    volume: '700ml',
    price: 35,
    image: '/images/bottles/chivas-regal-12-700ml.png',
    imageStyle: 'cutout',
  }),
  product({
    id: 'buchanans-deluxe-750ml',
    name: "Buchanan's Deluxe",
    category: 'Whisky',
    volume: '750ml',
    price: 45,
    image: '/images/catalog/buchanans-deluxe-750ml.jpg',
    imageStyle: 'photo',
  }),
  product({
    id: 'buchanans-pineapple-750ml',
    name: "Buchanan's Piña",
    category: 'Whisky',
    volume: '750ml',
    price: 60,
    image: '/images/catalog/buchanans-pina.jpg',
    imageStyle: 'photo',
  }),
  product({
    id: 'buchanans-18-750ml',
    name: "Buchanan's 18",
    category: 'Whisky',
    volume: '750ml',
    price: 110,
    image: '/images/bottles/buchanans-18-750ml.png',
    imageStyle: 'cutout',
  }),
  product({
    id: 'chivas-15-700ml',
    name: 'Chivas Regal 15',
    category: 'Whisky',
    volume: '700ml',
    price: 60,
    image: '/images/catalog/chivas-regal-15.jpg',
    imageStyle: 'photo',
  }),
  product({
    id: 'jack-daniels-fire-1l',
    name: "Jack Daniel's Fire",
    category: 'Whisky',
    volume: '1L',
    price: 45,
    image: '/images/bottles/jack-daniels-fire-1l.png',
    imageStyle: 'cutout',
  }),
  product({
    id: 'jack-daniels-no7-1l',
    name: "Jack Daniel's No. 7",
    category: 'Whisky',
    volume: '1L',
    price: 45,
    image: '/images/bottles/jack-daniels-no7-1l.png',
    imageStyle: 'cutout',
  }),
  product({
    id: 'johnnie-walker-black-1l',
    name: 'Johnnie Walker Black Label',
    category: 'Whisky',
    volume: '1L',
    price: 45,
    image: '/images/catalog/johnnie-walker-black-1l.jpg',
    imageStyle: 'photo',
  }),
  product({
    id: 'johnnie-walker-blue-label-750ml',
    name: 'Johnnie Walker Blue Label',
    category: 'Whisky',
    volume: '750ml',
    price: 235,
    image: '/images/catalog/johnnie-walker-blue-label.jpg',
    imageStyle: 'photo',
    vip: true,
  }),
  product({
    id: 'johnnie-walker-blue-label-1l',
    name: 'Johnnie Walker Blue Label',
    category: 'Whisky',
    volume: '1L',
    price: 280,
    image: '/images/catalog/johnnie-walker-blue-label.jpg',
    imageStyle: 'photo',
    vip: true,
  }),
  product({
    id: 'royal-salute-21-700ml',
    name: 'Royal Salute 21',
    category: 'Whisky',
    volume: '700ml',
    price: 150,
    image: '/images/catalog/royal-salute-21.jpg',
    imageStyle: 'photo',
    vip: true,
  }),
  product({
    id: 'royal-salute-21-750ml',
    name: 'Royal Salute 21',
    category: 'Whisky',
    volume: '750ml',
    price: 170,
    image: '/images/catalog/royal-salute-21.jpg',
    imageStyle: 'photo',
    vip: true,
  }),
  product({
    id: 'the-glenlivet-founders-reserve-700ml',
    name: "The Glenlivet Founder's Reserve",
    category: 'Whisky',
    volume: '700ml',
    price: 45,
    image: '/images/catalog/the-glenlivet-founders-reserve.jpg',
    imageStyle: 'photo',
  }),
  product({
    id: 'don-julio-blanco-750ml',
    name: 'Don Julio Blanco',
    category: 'Tequila',
    volume: '750ml',
    price: 70,
    image: '/images/bottles/don-julio-blanco-750ml.png',
    imageStyle: 'cutout',
  }),
  product({
    id: 'don-julio-70-750ml',
    name: 'Don Julio 70',
    category: 'Tequila',
    volume: '750ml',
    price: 110,
    image: '/images/bottles/don-julio-70-750ml.png',
    imageStyle: 'cutout',
  }),
  product({
    id: 'patron-silver-1l',
    name: 'Patrón Silver',
    category: 'Tequila',
    volume: '1L',
    price: 75,
    image: '/images/bottles/patron-silver-1l.png',
    imageStyle: 'cutout',
  }),
  product({
    id: 'casa-dragones-silver-750ml',
    name: 'Casa Dragones Silver',
    category: 'Tequila',
    volume: '750ml',
    price: 145,
    image: '/images/bottles/casa-dragones-silver-750ml.png',
    imageStyle: 'cutout',
    vip: true,
  }),
  product({
    id: 'don-julio-1942-750ml',
    name: 'Don Julio 1942',
    category: 'Tequila',
    volume: '750ml',
    price: 200,
    image: '/images/catalog/don-julio-1942.jpg',
    imageStyle: 'photo',
    vip: true,
  }),
  product({
    id: 'jose-cuervo-gold-750ml',
    name: 'José Cuervo Gold',
    category: 'Tequila',
    volume: '750ml',
    price: 25,
    image: '/images/bottles/jose-cuervo-gold-750ml.png',
    imageStyle: 'cutout',
  }),
  product({
    id: 'jose-cuervo-silver-750ml',
    name: 'José Cuervo Silver',
    category: 'Tequila',
    volume: '750ml',
    price: 25,
    image: '/images/bottles/jose-cuervo-silver-750ml.png',
    imageStyle: 'cutout',
  }),
  product({
    id: 'abuelo-anejo-750ml',
    name: 'Abuelo Añejo',
    category: 'Ron',
    volume: '750ml',
    price: 13,
    image: '/images/bottles/abuelo-anejo-750ml.png',
    imageStyle: 'cutout',
  }),
  product({
    id: 'amarillo-de-manzanares-750ml',
    name: 'Amarillo de Manzanares',
    category: 'Ron',
    volume: '750ml',
    price: 15,
    image: '/images/bottles/amarillo-de-manzanares-750ml.png',
    imageStyle: 'cutout',
  }),
  product({
    id: 'botran-12-750ml',
    name: 'Botran 12',
    category: 'Ron',
    volume: '750ml',
    price: 37,
    image: '/images/bottles/botran-12-750ml.png',
    imageStyle: 'cutout',
  }),
  product({
    id: 'botran-18-750ml',
    name: 'Botran 18',
    category: 'Ron',
    volume: '750ml',
    price: 65,
    image: '/images/bottles/botran-18-750ml.png',
    imageStyle: 'cutout',
  }),
  product({
    id: 'grey-goose-1l',
    name: 'Grey Goose',
    category: 'Vodka',
    volume: '1L',
    price: 55,
    image: '/images/bottles/grey-goose-1l.png',
    imageStyle: 'cutout',
  }),
  product({
    id: 'grey-goose-la-poire-1l',
    name: 'Grey Goose La Poire',
    category: 'Vodka',
    volume: '1L',
    price: 60,
    image: '/images/bottles/grey-goose-la-poire-1l.png',
    imageStyle: 'cutout',
  }),
  product({
    id: 'grey-goose-lorange-1l',
    name: "Grey Goose L'Orange",
    category: 'Vodka',
    volume: '1L',
    price: 60,
    image: '/images/bottles/grey-goose-lorange-1l.png',
    imageStyle: 'cutout',
  }),
  product({
    id: 'moet-imperial-750ml',
    name: 'Moët & Chandon Impérial',
    category: 'Champagne',
    volume: '750ml',
    price: 88,
    image: '/images/bottles/moet-imperial-750ml.png',
    imageStyle: 'cutout',
  }),
  product({
    id: 'moet-ice-imperial-750ml',
    name: 'Moët & Chandon Ice Impérial',
    category: 'Champagne',
    volume: '750ml',
    price: 110,
    image: '/images/bottles/moet-ice-imperial-750ml.png',
    imageStyle: 'cutout',
  }),
  product({
    id: 'sheridans-1l',
    name: "Sheridan's",
    category: 'Licores',
    volume: '1L',
    price: 40,
    image: '/images/bottles/sheridans-1l.png',
    imageStyle: 'cutout',
  }),
  product({
    id: 'jagermeister-1l',
    name: 'Jägermeister',
    category: 'Licores',
    volume: '1L',
    price: 30,
    image: '/images/bottles/jagermeister-1l.png',
    imageStyle: 'cutout',
  }),
  product({
    id: 'gran-malo-spicy-tamarindo-ec-750ml',
    name: 'Gran Malo Spicy Tamarindo (EC)',
    category: 'Licores',
    volume: '750ml',
    price: 25,
    image: '/images/catalog/gran-malo.jpg',
    imageStyle: 'photo',
  }),
  product({
    id: 'gran-malo-spicy-tamarindo-imp-750ml',
    name: 'Gran Malo Spicy Tamarindo (Importado)',
    category: 'Licores',
    volume: '750ml',
    price: 45,
    image: '/images/catalog/gran-malo.jpg',
    imageStyle: 'photo',
  }),
]

export const VIP_ROWS = [
  {
    label: 'Johnnie Walker Blue Label',
    priceLabel: '$235 / $280',
    productIds: ['johnnie-walker-blue-label-750ml', 'johnnie-walker-blue-label-1l'],
  },
  {
    label: 'Don Julio 1942',
    priceLabel: '$200',
    productIds: ['don-julio-1942-750ml'],
  },
  {
    label: 'Royal Salute 21',
    priceLabel: '$150 / $170',
    productIds: ['royal-salute-21-700ml', 'royal-salute-21-750ml'],
  },
  {
    label: 'Casa Dragones Silver',
    priceLabel: '$145',
    productIds: ['casa-dragones-silver-750ml'],
  },
] as const

export const PRODUCT_BY_ID = Object.fromEntries(PRODUCTS.map((item) => [item.id, item]))
export const COMBO_BY_ID = Object.fromEntries(COMBOS.map((item) => [item.id, item]))

export const COMBO_UPGRADES: Record<string, { comboId: string; copy: string }> = {
  'buchanans-deluxe-750ml': {
    comboId: 'promo-buchanans-deluxe-3',
    copy: 'Cámbialo al Combo x3 por $125 y ahorra $10',
  },
  'buchanans-pineapple-750ml': {
    comboId: 'promo-buchanans-pina-2',
    copy: 'Cámbialo al Combo x2 por $105 y ahorra $15',
  },
  'the-glenlivet-founders-reserve-700ml': {
    comboId: 'promo-glenlivet-2',
    copy: 'Cámbialo al Combo x2 por $80 y ahorra $10',
  },
  'johnnie-walker-black-1l': {
    comboId: 'promo-johnnie-black-3',
    copy: 'Cámbialo al Combo x3 por $125 y ahorra $10',
  },
}

export const VIP_PRICE_FLOOR = 150

export function formatUsd(value: number) {
  return `$${value}`
}

export function normalizeSearch(value: string) {
  return value
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .trim()
}
