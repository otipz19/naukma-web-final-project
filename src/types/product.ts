export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  categoryId: string;
  imageUrl: string;
  rating: number;
  inStock: boolean;
  createdAt: string;
  featured: boolean;
}
