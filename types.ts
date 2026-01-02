
export interface Ingredient {
  name: string;
  detail: string;
}

export interface Dish {
  id: string;
  name: string;
  description: string;
  price: string;
  category: string;
  image: string;
  ingredients: Ingredient[];
  accentColor: string;
  flavorProfile: {
    sweet: number;
    savory: number;
    spice: number;
    umami: number;
  };
}
