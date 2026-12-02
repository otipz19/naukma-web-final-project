export interface OrderCustomer {
  name: string;
  email: string;
  address: string;
  comment: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface NewOrder {
  customer: OrderCustomer;
  items: OrderItem[];
  total: number;
  createdAt: string;
}

export interface Order extends NewOrder {
  id: string;
}
