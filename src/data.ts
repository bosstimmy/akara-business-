import { AkaraVariant, SideItem, BoxSize, AreaOption } from './types';

export const AKARA_VARIANTS: AkaraVariant[] = [
  {
    id: 'classic-spicy',
    name: 'The Classic Scotch Bonnet',
    description: 'Our legendary traditional Akara. Light, airy, and golden-crisp bean cakes blended with finely chopped red onions, sweet bell peppers, and a perfectly balanced kick of fresh Lagos scotch bonnet peppers (Ata Rodo).',
    price: 1500,
    tags: ['Traditional', 'Spicy', 'Crispy'],
    spiciness: 'Spicy',
    funFact: 'Hand-beaten for exactly 15 minutes to trap micro-air bubbles, making them incredibly fluffy inside.',
    imageSeed: 'classic_akara'
  },
  {
    id: 'cheesy-core',
    name: 'The Cheesy-Core Melt',
    description: 'A modern gourmet twist. Traditional fluffy bean batter wrapped around a decadent core of melting local artisan mozzarella and sharp cheddar. Crisp on the outside, warm and stretch-cheesy on the inside.',
    price: 2400,
    tags: ['Gourmet', 'Savory', 'Cheese-Filled'],
    spiciness: 'Mild',
    funFact: 'Each cheese-core Akara must be fried at exactly 175°C to melt the cheese without overbrowning the crust.',
    imageSeed: 'cheesy_akara'
  },
  {
    id: 'prawn-deluxe',
    name: 'The Ikeja Prawn Deluxe',
    description: 'Rich, luxurious, and deeply flavorful. Our premium batter generously infused with seasoned whole dried mini-prawns, minced wild garlic, and a hint of smoked crayfish dust. A Lagos mainland favorite.',
    price: 2800,
    tags: ['Seafood', 'Rich', 'Mainland Favorite'],
    spiciness: 'Mild',
    funFact: 'Inspired by the historic coastal fishers of Lagos, bringing an authentic oceanic depth to every bite.',
    imageSeed: 'prawn_akara'
  },
  {
    id: 'honey-ginger',
    name: 'The Sweet Honey-Ginger Drizzle',
    description: 'An exquisite play of opposites. Mildly spiced bean fritters infused with aromatic crushed ginger and fresh lemongrass zest, served with a separate side of pure wild Nigerian honey for drizzling.',
    price: 1900,
    tags: ['Sweet & Savory', 'Ginger', 'Unique'],
    spiciness: 'None',
    funFact: 'Designed specifically for brunch lovers who enjoy pairing the earthiness of beans with sweet golden honey.',
    imageSeed: 'honey_akara'
  },
  {
    id: 'scent-leaf-herb',
    name: 'The Scent-Leaf Herb Infusion',
    description: 'Fragrant and restorative. Beautiful green-speckled Akara whipped with freshly shredded Lagos scent leaf (Efirin), sweet basil, white pepper, and spring onions. Earthy, fresh, and deeply aromatic.',
    price: 1700,
    tags: ['Herbal', 'Aromatic', 'Healthy Kick'],
    spiciness: 'Mild',
    funFact: 'Scent leaf is traditionally celebrated in West Africa for its rich antioxidants and soothing herbal properties.',
    imageSeed: 'herbal_akara'
  }
];

export const SIDES_ITEMS: SideItem[] = [
  {
    id: 'agege-bread',
    name: 'Freshly Baked Agege Bread',
    price: 800,
    description: 'The legendary Lagos bread: incredibly soft, stretchy, sweet, and perfect for squeezing Akara inside to make a classic sandwich.',
    category: 'bread'
  },
  {
    id: 'spiced-ogi',
    name: 'Ginger-Spiced Ogi (Pap)',
    price: 1000,
    description: 'Traditional silky-smooth hot fermented corn porridge, carefully simmered with crushed ginger, cloves, and a dash of sweet milk.',
    category: 'traditional'
  },
  {
    id: 'creamy-custard',
    name: 'Creamy Vanilla Custard',
    price: 1200,
    description: 'Steaming hot, velvety smooth vanilla custard. A classic sweet companion to elevate your crispy savory Akara.',
    category: 'traditional'
  },
  {
    id: 'ata-dindin',
    name: 'Spicy Pepper Jam (Ata Dindin)',
    price: 600,
    description: 'Our slow-cooked signature red bell pepper sauce, simmered in premium palm oil with onions, locust beans (iru), and local spices.',
    category: 'dip'
  },
  {
    id: 'sweet-dodo',
    name: 'Caramelized Fried Plantain (Dodo)',
    price: 900,
    description: 'Perfectly ripe, thick-cut sweet yellow plantains fried to a deep golden, caramelized finish.',
    category: 'traditional'
  },
  {
    id: 'zobo-drink',
    name: 'Chilled Hibiscus Zobo Elixir',
    price: 1100,
    description: 'Ice-cold hibiscus flower tea, cold-brewed for 12 hours with sweet pineapples, spicy ginger, cloves, and orange peel.',
    category: 'drink'
  }
];

export const BOX_SIZES: BoxSize[] = [
  {
    id: 'solo-cara',
    name: 'The Solo Cara Pack',
    capacity: '8 Akara pieces + 2 custom sides',
    basePrice: 800,
    description: 'Our beautifully packaged single-serving box. Fits perfectly in one hand, designed for a high-quality personal breakfast or midday craving.',
    maxSides: 2
  },
  {
    id: 'ikeja-duo',
    name: 'The Ikeja Duo Feast',
    capacity: '16 Akara pieces + 3 custom sides',
    basePrice: 1500,
    description: 'A gorgeous, double-compartment sharing box. Ideal for a morning date, a workspace treat, or sharing with a close friend in Ikeja.',
    maxSides: 3
  },
  {
    id: 'gra-platter',
    name: 'The GRA Sovereign Platter',
    capacity: '32 Akara pieces + 5 custom sides',
    basePrice: 2800,
    description: 'Our crown jewel. A magnificent wooden-textured master platter box with separated dipping sections. Perfect for family brunch, office teams, or Alausa board meetings.',
    maxSides: 5
  }
];

export const AREA_OPTIONS: AreaOption[] = [
  { name: 'Ikeja GRA', deliveryFee: 1500 },
  { name: 'Allen Avenue / Toyin Street', deliveryFee: 1000 },
  { name: 'Opebi / Salvation', deliveryFee: 1200 },
  { name: 'Adeniyi Jones', deliveryFee: 1100 },
  { name: 'Alausa / Secretariat', deliveryFee: 1000 },
  { name: 'Computer Village / Medical Road', deliveryFee: 1200 },
  { name: 'Maryland / Shonibare Estate', deliveryFee: 1600 },
  { name: 'Obafemi Awolowo Way', deliveryFee: 1000 },
  { name: 'Self-Pickup (Ikeja Kitchen, Near Allen Roundabout)', deliveryFee: 0 }
];

export const WHATSAPP_NUMBER = '2348123456789'; // Nigeria format
