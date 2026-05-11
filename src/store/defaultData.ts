import type { MenuItem, Promo, RestaurantInfo } from '../types';

export const DEFAULT_RESTAURANT_INFO: RestaurantInfo = {
  name: 'Breakfast To Breakfast',
  tagline: 'La saveur qui ne dort jamais',
  whatsapp: '22892038782',
  address: 'Boulevard du 30 Août, Douane - Adidogomé, Lomé, Togo',
  hours: 'Tous les jours · 9h00 – 23h00',
  phones: ['+228 92 03 87 82', '+228 99 75 55 55', '+228 92 13 88 79'],
  instagram: '',
  facebook: '',
  rating: '4.7',
  delivery_note: 'Livraison disponible sur WhatsApp',
};

export const DEFAULT_CATEGORIES: string[] = [
  'Sandwichs & Wraps',
  'Plats chauds',
  'Mezze & Entrées',
  'Pizzas',
  'Petit-déjeuner',
  'Boissons',
  'Desserts',
];

export const DEFAULT_MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Shawarma Poulet',
    description: 'Poulet mariné aux épices, tomates, cornichons, sauce blanche',
    price: 2500,
    category: 'Sandwichs & Wraps',
    available: true,
    unsplash: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=800&auto=format&fit=crop', // shawarma wrap
  },
  {
    id: '2',
    name: 'Shawarma Viande',
    description: 'Bœuf épicé, légumes frais, sauce tahini maison',
    price: 3000,
    category: 'Sandwichs & Wraps',
    available: true,
    unsplash: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?q=80&w=800&auto=format&fit=crop', // meat wrap
  },
  {
    id: '3',
    name: 'Falafel Wrap',
    description: 'Falafels maison croustillants, houmous, salade fraîche, pita',
    price: 2000,
    category: 'Sandwichs & Wraps',
    available: true,
    unsplash: 'https://images.unsplash.com/photo-1593504049359-74330189a345?q=80&w=800&auto=format&fit=crop', // falafel wrap
  },
  {
    id: '4',
    name: 'Assiette Mixte Grill',
    description: 'Brochettes poulet et viande, riz parfumé, salade togolaise',
    price: 5500,
    category: 'Plats chauds',
    available: true,
    unsplash: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800&auto=format&fit=crop', // grilled meat platter
  },
  {
    id: '5',
    name: 'Poulet Rôti Complet',
    description: 'Demi-poulet rôti aux épices du Liban, frites maison, sauce ail',
    price: 4500,
    category: 'Plats chauds',
    available: true,
    unsplash: 'https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?q=80&w=800&auto=format&fit=crop', // roasted chicken
  },
  {
    id: '6',
    name: 'Houmous Maison',
    description: "Pois chiches mixés, tahini artisanal, huile d'olive, citron pressé",
    price: 1500,
    category: 'Mezze & Entrées',
    available: true,
    unsplash: 'https://images.unsplash.com/photo-1593504049359-74330189a345?q=80&w=800&auto=format&fit=crop', // hummus
  },
  {
    id: '7',
    name: 'Falafel (6 pièces)',
    description: 'Boulettes de pois chiches frites, sauce yaourt à la menthe fraîche',
    price: 1800,
    category: 'Mezze & Entrées',
    available: true,
    unsplash: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?q=80&w=800&auto=format&fit=crop', // falafel balls
  },
  {
    id: '8',
    name: 'Pizza Classique',
    description: 'Sauce tomate maison, mozzarella fondante, basilic frais',
    price: 4000,
    category: 'Pizzas',
    available: true,
    unsplash: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=800&auto=format&fit=crop', // pizza margherita
  },
  {
    id: '9',
    name: 'Pizza Mixte',
    description: 'Poulet grillé, poivrons, oignons, mozzarella, sauce piquante',
    price: 4500,
    category: 'Pizzas',
    available: true,
    unsplash: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop', // pizza chicken
  },
  {
    id: '10',
    name: 'Omelette Complète',
    description: '3 œufs frais, fromage fondu, légumes du marché, pain grillé beurré',
    price: 2000,
    category: 'Petit-déjeuner',
    available: true,
    unsplash: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?q=80&w=800&auto=format&fit=crop', // omelette
  },
  {
    id: '11',
    name: 'Pancakes & Sirop',
    description: "3 pancakes moelleux, sirop d'érable, beurre frais du matin",
    price: 2200,
    category: 'Petit-déjeuner',
    available: true,
    unsplash: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?q=80&w=800&auto=format&fit=crop', // pancakes
  },
  {
    id: '12',
    name: 'Jus Citron Menthe',
    description: 'Citron pressé à la minute, menthe fraîche, eau pétillante, sucre de canne',
    price: 1000,
    category: 'Boissons',
    available: true,
    unsplash: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop', // lemon mint
  },
  {
    id: '13',
    name: 'Jus de Bissap',
    description: 'Hibiscus, gingembre frais, citron vert — recette maison togolaise',
    price: 800,
    category: 'Boissons',
    available: true,
    unsplash: 'https://images.unsplash.com/photo-1497534547324-0ebb3f052e88?q=80&w=800&auto=format&fit=crop', // bissap/hibiscus
  },
  {
    id: '14',
    name: 'Café Noir',
    description: 'Espresso double, torréfaction locale, servi chaud',
    price: 600,
    category: 'Boissons',
    available: true,
    unsplash: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop', // coffee
  },
  {
    id: '15',
    name: 'Baklava (3 pièces)',
    description: "Feuilleté croustillant au miel, pistaches et noix, arôme fleur d'oranger",
    price: 1500,
    category: 'Desserts',
    available: true,
    unsplash: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop', // baklava
  },
];

export const DEFAULT_PROMOS: Promo[] = [
  {
    id: 'p1',
    title: 'Shawarma + Boisson',
    description: '1 Shawarma au choix (poulet ou viande) + 1 Jus frais maison',
    originalPrice: 3500,
    promoPrice: 2800,
    badgeText: 'OFFRE LIMITÉE',
    badgeColor: '#B85C38',
    active: true,
    unsplash: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=800&auto=format&fit=crop',
    info: "Valable ce soir jusqu'à 23h",
  },
  {
    id: 'p2',
    title: 'Menu Mezze Complet',
    description: 'Houmous artisanal + Falafel (6 pcs) + Pita fraîche + Boisson fraîche',
    originalPrice: 5000,
    promoPrice: 3900,
    badgeText: 'NOUVEAU',
    badgeColor: '#3D5236',
    active: true,
    unsplash: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800&auto=format&fit=crop',
    info: 'Notre bestseller du moment',
  },
  {
    id: 'p3',
    title: 'Breakfast Complet',
    description: "Omelette 3 œufs + Toast beurré + Jus d'orange pressé + Café noir",
    originalPrice: 3000,
    promoPrice: 2200,
    badgeText: 'MATIN',
    badgeColor: 'rgba(212,150,42,0.90)',
    active: true,
    unsplash: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?q=80&w=800&auto=format&fit=crop',
    info: 'Disponible 9h → 12h uniquement',
  },
];
