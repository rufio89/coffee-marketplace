export interface City {
  id: string;
  name: string;
  state: string;
  region: string;
  imageUrl: string;
  description: string;
}

export interface Roaster {
  id: string;
  name: string;
  cityId: string;
  neighborhood: string;
  founded: number;
  description: string;
  specialties: string[];
  tags: string[];
  imageUrl: string;
  websiteUrl: string;
  featured: boolean;
}

export type RoastLevel = 'light' | 'medium-light' | 'medium' | 'medium-dark' | 'dark';

export interface Product {
  id: string;
  roasterId: string;
  name: string;
  origin: string;
  process: string;
  roastLevel: RoastLevel;
  flavorNotes: string[];
  description: string;
  weightOz: number;
  priceInCents: number;
  imageUrl: string;
  buyUrl: string;
}
