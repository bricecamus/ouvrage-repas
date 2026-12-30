export type Store = 'IGA' | 'Maxi' | 'Super C' | 'Métro' | 'Walmart' | 'Provigo';

export const STORES: Store[] = ['IGA', 'Maxi', 'Super C', 'Métro', 'Walmart', 'Provigo'];

export interface Recipe {
  id: string;
  name: string;
  ingredients: string[];
}

export const RECIPES: Recipe[] = [
  { id: 'r1', name: 'Pâtes à la bolognaise', ingredients: ['boeuf', 'pâtes', 'tomates', 'oignons'] },
  { id: 'r2', name: 'Poulet rôti et légumes', ingredients: ['poulet', 'pommes de terre', 'carottes', 'oignons'] },
  { id: 'r3', name: 'Poisson grillé et riz', ingredients: ['poisson', 'riz', 'légumes'] },
  { id: 'r4', name: 'Omelette et pain', ingredients: ['oeufs', 'fromage', 'pain', 'lait'] },
  { id: 'r5', name: 'Chili con carne', ingredients: ['boeuf', 'tomates', 'oignons', 'légumes'] },
  { id: 'r6', name: 'Porc aux pommes de terre', ingredients: ['porc', 'pommes de terre', 'carottes', 'oignons'] },
  { id: 'r7', name: 'Salade de poulet', ingredients: ['poulet', 'légumes', 'tomates'] },
  { id: 'r8', name: 'Riz au poulet', ingredients: ['poulet', 'riz', 'oignons', 'carottes'] },
];

// Prix mock par ingrédient et par épicerie (en $ CAD)
export const PRICES: Record<string, Record<Store, number>> = {
  boeuf: { IGA: 8.99, Maxi: 7.49, 'Super C': 7.99, Métro: 8.49, Walmart: 7.29, Provigo: 8.79 },
  pâtes: { IGA: 2.49, Maxi: 1.99, 'Super C': 2.19, Métro: 2.39, Walmart: 1.89, Provigo: 2.59 },
  tomates: { IGA: 3.49, Maxi: 2.99, 'Super C': 3.19, Métro: 3.29, Walmart: 2.79, Provigo: 3.59 },
  oignons: { IGA: 1.99, Maxi: 1.49, 'Super C': 1.69, Métro: 1.89, Walmart: 1.39, Provigo: 2.09 },
  poulet: { IGA: 9.99, Maxi: 8.49, 'Super C': 8.99, Métro: 9.49, Walmart: 8.29, Provigo: 9.79 },
  'pommes de terre': { IGA: 3.99, Maxi: 2.99, 'Super C': 3.49, Métro: 3.79, Walmart: 2.79, Provigo: 4.09 },
  carottes: { IGA: 2.49, Maxi: 1.99, 'Super C': 2.29, Métro: 2.39, Walmart: 1.79, Provigo: 2.59 },
  poisson: { IGA: 11.99, Maxi: 10.49, 'Super C': 10.99, Métro: 11.49, Walmart: 9.99, Provigo: 12.19 },
  riz: { IGA: 4.49, Maxi: 3.49, 'Super C': 3.99, Métro: 4.19, Walmart: 3.29, Provigo: 4.59 },
  légumes: { IGA: 4.99, Maxi: 3.99, 'Super C': 4.49, Métro: 4.69, Walmart: 3.79, Provigo: 5.09 },
  oeufs: { IGA: 4.29, Maxi: 3.49, 'Super C': 3.89, Métro: 4.09, Walmart: 3.29, Provigo: 4.39 },
  fromage: { IGA: 6.99, Maxi: 5.49, 'Super C': 5.99, Métro: 6.49, Walmart: 5.29, Provigo: 6.89 },
  pain: { IGA: 3.49, Maxi: 2.49, 'Super C': 2.99, Métro: 3.29, Walmart: 2.29, Provigo: 3.59 },
  lait: { IGA: 4.29, Maxi: 3.79, 'Super C': 3.99, Métro: 4.19, Walmart: 3.59, Provigo: 4.39 },
  porc: { IGA: 7.99, Maxi: 6.49, 'Super C': 6.99, Métro: 7.49, Walmart: 6.29, Provigo: 7.89 },
};

export interface StoreTotal {
  store: Store;
  total: number;
}

export function cheapestStoreFor(recipe: Recipe): { store: Store; total: number; breakdown: StoreTotal[] } {
  const breakdown: StoreTotal[] = STORES.map((store) => {
    const total = recipe.ingredients.reduce((sum, ing) => {
      const p = PRICES[ing]?.[store];
      return sum + (p ?? 0);
    }, 0);
    return { store, total: Math.round(total * 100) / 100 };
  });
  breakdown.sort((a, b) => a.total - b.total);
  return { store: breakdown[0].store, total: breakdown[0].total, breakdown };
}

export const DAYS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];

export function generateWeekPlan(): { day: string; recipe: Recipe; cheapest: Store; total: number }[] {
  const shuffled = [...RECIPES].sort(() => Math.random() - 0.5);
  return DAYS.map((day, idx) => {
    const recipe = shuffled[idx % shuffled.length];
    const { store, total } = cheapestStoreFor(recipe);
    return { day, recipe, cheapest: store, total };
  });
}