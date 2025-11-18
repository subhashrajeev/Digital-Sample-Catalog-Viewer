export type Category = 'Laminates' | 'Ply' | 'Handles' | 'Hinges' | 'Finishes';

export interface Sample {
  id: string;
  category: Category;
  image: string;
  brand: string;
  sku: string;
  colorCode: string;
  description: string;
  cost?: number;
  tags?: string[];
}

export interface FilterOptions {
  category?: Category;
  brand?: string;
  colorCode?: string;
  minPrice?: number;
  maxPrice?: number;
  searchQuery?: string;
}
