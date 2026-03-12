import productsJson from "./products.json";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductGalleryItem {
  label: string;
  gradient: string;
  accent: string;
  mood: string;
}

export interface Product {
  id: string;
  title: string;
  category: string;
  price: number;
  originalPrice: number | null;
  description: string;
  colors: ProductColor[];
  sizes: string[];
  stock: number;
  details: string[];
  care: string[];
  gallery: ProductGalleryItem[];
}

const products = productsJson as Product[];

export const categories = ["Vestidos", "Blusas", "Faldas", "Conjuntos"];

export const priceRanges = [
  { label: "$0 - $80.000", min: 0, max: 80000 },
  { label: "$80.000 - $120.000", min: 80000, max: 120000 },
  { label: "$120.000 - $160.000", min: 120000, max: 160000 },
  { label: "$160.000 - $260.000", min: 160000, max: 260000 },
];

export function getProducts() {
  return products;
}

export function getAllProductIds() {
  return products.map((product) => product.id);
}

export function getProductById(id: string) {
  return products.find((product) => product.id === id);
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat("es-CL").format(value);
}

export function getDiscountPercentage(product: Product) {
  if (!product.originalPrice || product.originalPrice <= product.price) {
    return null;
  }

  return Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );
}

export function getSavings(product: Product) {
  if (!product.originalPrice || product.originalPrice <= product.price) {
    return null;
  }

  return product.originalPrice - product.price;
}
