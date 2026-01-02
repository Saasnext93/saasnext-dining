
import { Dish } from './types';

export const MENU_DATA: Dish[] = [
  {
    id: '01',
    name: 'Wild Orchard Tartare',
    description: 'A delicate balance of hand-cut heritage beef, infused with smoked marrow and topped with pickled elderberries.',
    price: '$28',
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2000&auto=format&fit=crop',
    accentColor: '#8B4513',
    ingredients: [
      { name: 'Heritage Beef', detail: 'Grass-fed prime cuts' },
      { name: 'Elderberries', detail: 'Pickled for 12 days' },
      { name: 'Smoked Marrow', detail: 'Oak-wood finish' },
      { name: 'Wild Sorrel', detail: 'Foraged daily' }
    ],
    flavorProfile: { sweet: 20, savory: 90, spice: 10, umami: 85 }
  },
  {
    id: '02',
    name: 'Seared Obsidian Scallops',
    description: 'Day-boat scallops crust-seared with activated charcoal salt, served over a velvet parsnip purée.',
    price: '$34',
    category: 'Marine',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=2000&auto=format&fit=crop',
    accentColor: '#2F4F4F',
    ingredients: [
      { name: 'Diver Scallops', detail: 'Hokkaido origin' },
      { name: 'Obsidian Salt', detail: 'Volcanic minerals' },
      { name: 'Velvet Parsnip', detail: 'Triple-strained' },
      { name: 'Lemon Balm', detail: 'Fresh zest' }
    ],
    flavorProfile: { sweet: 40, savory: 60, spice: 5, umami: 95 }
  },
  {
    id: '03',
    name: 'The Golden Pheasant',
    description: 'Roasted pheasant breast glazed in wildflower honey and lavender, accompanied by hearth-roasted vegetables.',
    price: '$42',
    category: 'The Hunt',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2000&auto=format&fit=crop',
    accentColor: '#DAA520',
    ingredients: [
      { name: 'Wild Pheasant', detail: 'Sustainably sourced' },
      { name: 'Wildflower Honey', detail: 'Local apiary' },
      { name: 'Dried Lavender', detail: 'Provence fields' },
      { name: 'Heirloom Roots', detail: 'Organic soil' }
    ],
    flavorProfile: { sweet: 70, savory: 75, spice: 30, umami: 60 }
  },
  {
    id: '04',
    name: 'Midnight Cocoa Dome',
    description: '70% dark chocolate shell encasing a molten raspberry heart with a hint of Himalayan pink sea salt.',
    price: '$18',
    category: 'Final Notes',
    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=2000&auto=format&fit=crop',
    accentColor: '#4B0082',
    ingredients: [
      { name: 'Dark Cocoa', detail: 'Equatorial beans' },
      { name: 'Raspberry Coulis', detail: 'Cold-pressed' },
      { name: 'Pink Sea Salt', detail: 'Ancient crystals' },
      { name: 'Gold Leaf', detail: '24-karat edible' }
    ],
    flavorProfile: { sweet: 95, savory: 15, spice: 5, umami: 40 }
  }
];
