import type { NewOrder, Order } from '../types/order';
import { postJson } from './httpClient';

export function createOrder(order: NewOrder): Promise<Order> {
  return postJson<Order>('/orders', order);
}
