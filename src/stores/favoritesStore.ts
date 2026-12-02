import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface FavoritesState {
  productIds: string[];
  toggle: (productId: string) => void;
}

const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set) => ({
      productIds: [],
      toggle: (productId) =>
        set(({ productIds }) => ({
          productIds: productIds.includes(productId)
            ? productIds.filter((id) => id !== productId)
            : [...productIds, productId],
        })),
    }),
    { name: 'kalyna-favorites' },
  ),
);

export function useFavoriteIds(): string[] {
  return useFavoritesStore((state) => state.productIds);
}

export function useFavoritesCount(): number {
  return useFavoritesStore((state) => state.productIds.length);
}

export function useIsFavorite(productId: string): boolean {
  return useFavoritesStore((state) => state.productIds.includes(productId));
}

export function useToggleFavorite(): (productId: string) => void {
  return useFavoritesStore((state) => state.toggle);
}
