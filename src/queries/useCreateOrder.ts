import { useMutation } from '@tanstack/react-query';
import { createOrder } from '../api/ordersApi';

export function useCreateOrder() {
  return useMutation({ mutationFn: createOrder });
}
