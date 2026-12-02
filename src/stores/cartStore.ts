import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  productId: string;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  add: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
}

const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: (productId) =>
        set(({ items }) => ({
          items: items.some((item) => item.productId === productId)
            ? items.map((item) =>
                item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item,
              )
            : [...items, { productId, quantity: 1 }],
        })),
      setQuantity: (productId, quantity) =>
        set(({ items }) => ({
          items: items.map((item) => (item.productId === productId ? { ...item, quantity } : item)),
        })),
      remove: (productId) =>
        set(({ items }) => ({ items: items.filter((item) => item.productId !== productId) })),
      clear: () => set({ items: [] }),
    }),
    { name: 'kalyna-cart' },
  ),
);

export function useCartItems(): CartItem[] {
  return useCartStore((state) => state.items);
}

export function useCartCount(): number {
  return useCartStore((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));
}

export function useIsInCart(productId: string): boolean {
  return useCartStore((state) => state.items.some((item) => item.productId === productId));
}

export function useAddToCart(): (productId: string) => void {
  return useCartStore((state) => state.add);
}

export function useSetCartQuantity(): (productId: string, quantity: number) => void {
  return useCartStore((state) => state.setQuantity);
}

export function useRemoveFromCart(): (productId: string) => void {
  return useCartStore((state) => state.remove);
}

export function useClearCart(): () => void {
  return useCartStore((state) => state.clear);
}
