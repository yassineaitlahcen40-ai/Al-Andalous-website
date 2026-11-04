export type Locale = "en" | "fr" | "ar";

export type SizePrice = {
  size: string;
  price: number;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  excerpt: string;
  imageUrl: string;
  images?: string[];
  imageAlt?: string;
  sizes: SizePrice[];
  defaultPrice: number;
  collection: string;
};

export type CartItem = {
  id: string;
  name: string;
  imageUrl: string;
  size: string;
  price: number;
  quantity: number;
};
