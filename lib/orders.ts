import { requireDatabase, sql, formatOrderNumber } from "@/lib/db";
import { ORDER_STATUSES, toOrderRecord, type OrderRecord, type OrderStatus, type StoredOrderItem } from "@/lib/order-types";

export async function insertOrder(input: {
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
  idempotencyKey: string;
}) {
  requireDatabase();
  return sql.begin(async (transaction) => {
    await transaction`SELECT pg_advisory_xact_lock(hashtext(${input.idempotencyKey}))`;
    const existing = await transaction`SELECT * FROM orders WHERE idempotency_key = ${input.idempotencyKey} LIMIT 1`;
    if (existing[0]) return toOrderRecord(existing[0] as Record<string, unknown>);

    const customerRows = await transaction`
      INSERT INTO customers (full_name, email, phone, country, address_line_1, address_line_2, city, region, postal_code)
      VALUES (${input.customerName}, ${input.customerEmail}, ${input.customerPhone}, ${input.country}, ${input.addressLine1}, ${input.addressLine2}, ${input.city}, ${input.region}, ${input.postalCode})
      RETURNING id
    `;
    const rows = await transaction`
      INSERT INTO orders (
        customer_id, customer_name, customer_email, customer_phone, country, address_line_1,
        address_line_2, city, region, postal_code, items, subtotal, delivery_cost, total, idempotency_key
      ) VALUES (
        ${customerRows[0].id}, ${input.customerName}, ${input.customerEmail}, ${input.customerPhone}, ${input.country}, ${input.addressLine1},
        ${input.addressLine2}, ${input.city}, ${input.region}, ${input.postalCode}, ${sql.json(input.items)}, ${input.subtotal}, ${input.deliveryCost}, ${input.total}, ${input.idempotencyKey}
      )
      RETURNING *
    `;
    const order = toOrderRecord(rows[0] as Record<string, unknown>);

    for (const item of input.items) {
      await transaction`
        INSERT INTO order_items (order_id, product_id, product_name, product_image_url, size, quantity, unit_price_mad, line_total_mad)
        VALUES (${order.id}, ${item.id}, ${item.name}, ${item.imageUrl}, ${item.size}, ${item.quantity}, ${item.unitPrice}, ${item.lineTotal})
      `;
    }
    return order;
  });
}

export async function getOrderById(id: string) {
  requireDatabase();
  const rows = await sql`SELECT * FROM orders WHERE id = ${id} LIMIT 1`;
  return rows[0] ? toOrderRecord(rows[0] as Record<string, unknown>) : null;
}

export async function listOrders(filters: { search?: string; status?: string; limit?: number } = {}) {
  requireDatabase();
  const limit = Math.min(Math.max(filters.limit || 100, 1), 200);
  const search = filters.search?.trim() ? `%${filters.search.trim()}%` : null;
  const orderNumberSearch = filters.search?.trim().toUpperCase().replace(/^ALA-/, "") || null;
  const status = filters.status && ORDER_STATUSES.includes(filters.status as OrderStatus) ? filters.status : null;
  let rows;

  if (search && status) {
    rows = await sql`SELECT * FROM orders WHERE (CAST(order_number AS TEXT) ILIKE ${search} OR CAST(order_number AS TEXT) ILIKE ${`%${orderNumberSearch}%`} OR customer_name ILIKE ${search} OR customer_phone ILIKE ${search}) AND status = ${status} ORDER BY created_at DESC LIMIT ${limit}`;
  } else if (search) {
    rows = await sql`SELECT * FROM orders WHERE CAST(order_number AS TEXT) ILIKE ${search} OR CAST(order_number AS TEXT) ILIKE ${`%${orderNumberSearch}%`} OR customer_name ILIKE ${search} OR customer_phone ILIKE ${search} ORDER BY created_at DESC LIMIT ${limit}`;
  } else if (status) {
    rows = await sql`SELECT * FROM orders WHERE status = ${status} ORDER BY created_at DESC LIMIT ${limit}`;
  } else {
    rows = await sql`SELECT * FROM orders ORDER BY created_at DESC LIMIT ${limit}`;
  }

  return rows.map((row) => toOrderRecord(row as Record<string, unknown>));
}

export async function updateOrderStatus(id: string, status: OrderStatus) {
  requireDatabase();
  if (!ORDER_STATUSES.includes(status)) {
    return null;
  }
  const rows = await sql`UPDATE orders SET status = ${status} WHERE id = ${id} RETURNING *`;
  return rows[0] ? toOrderRecord(rows[0] as Record<string, unknown>) : null;
}

export async function getOrderSummary() {
  requireDatabase();
  const rows = await sql`
    SELECT
      COUNT(*)::int AS total,
      COUNT(*) FILTER (WHERE status = 'New')::int AS new_orders,
      COUNT(*) FILTER (WHERE status = 'Confirmed')::int AS confirmed,
      COUNT(*) FILTER (WHERE status = 'Preparing')::int AS preparing,
      COUNT(*) FILTER (WHERE status = 'Shipped')::int AS shipped,
      COUNT(*) FILTER (WHERE status = 'Delivered')::int AS delivered,
      COUNT(*) FILTER (WHERE status = 'Cancelled')::int AS cancelled,
      COALESCE(SUM(total) FILTER (WHERE status = 'Delivered'), 0)::numeric AS delivered_revenue
    FROM orders
  `;
  const row = rows[0] as Record<string, unknown>;
  return {
    total: Number(row.total),
    newOrders: Number(row.new_orders),
    confirmed: Number(row.confirmed),
    preparing: Number(row.preparing),
    shipped: Number(row.shipped),
    delivered: Number(row.delivered),
    cancelled: Number(row.cancelled),
    deliveredRevenue: Number(row.delivered_revenue)
  };
}

export function publicOrderNumber(order: OrderRecord) {
  return formatOrderNumber(order.orderNumber);
}