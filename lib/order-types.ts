export const ORDER_STATUSES = [
  "New",
  "Confirmed",
  "Preparing",
  "Shipped",
  "Delivered",
  "Cancelled"
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export type StoredOrderItem = {
  id: string;
  name: string;
  imageUrl: string;
  size: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
};

export type OrderRecord = {
  id: string;
  orderNumber: number;
  customerName: string;
  customerEmail: string | null;
  customerPhone: string;
  country: string;
  addressLine1: string;
  addressLine2: string | null;
  city: string;
  region: string;
  postalCode: string;
  items: StoredOrderItem[];
  subtotal: number;
  deliveryCost: number;
  total: number;
  paymentMethod: "cod";
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
};

export function toOrderRecord(row: Record<string, unknown>): OrderRecord {
  return {
    id: String(row.id),
    orderNumber: Number(row.order_number),
    customerName: String(row.customer_name),
    customerEmail: row.customer_email ? String(row.customer_email) : null,
    customerPhone: String(row.customer_phone),
    country: String(row.country),
    addressLine1: String(row.address_line_1),
    addressLine2: row.address_line_2 ? String(row.address_line_2) : null,
    city: String(row.city),
    region: String(row.region),
    postalCode: String(row.postal_code),
    items: row.items as StoredOrderItem[],
    subtotal: Number(row.subtotal),
    deliveryCost: Number(row.delivery_cost),
    total: Number(row.total),
    paymentMethod: "cod",
    status: row.status as OrderStatus,
    createdAt: new Date(String(row.created_at)).toISOString(),
    updatedAt: new Date(String(row.updated_at)).toISOString()
  };
}