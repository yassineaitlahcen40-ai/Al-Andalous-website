import { isDatabaseConfigured } from "@/lib/db";
import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";

import { isLocale } from "@/lib/i18n";
import { notifyNewOrder } from "@/lib/notifications";
import { insertOrder, publicOrderNumber } from "@/lib/orders";
import { getProducts } from "@/lib/products";

type CheckoutRequest = {
  paymentMethod: "cod";
  locale: string;
  customer: {
    name: string;
    email?: string;
    phone: string;
    country: string;
    address1: string;
    address2?: string;
    city: string;
    region: string;
    postalCode: string;
  };
  items: Array<{ id: string; size: string; quantity: number }>;
  idempotencyKey?: string;
};

const FREE_SHIPPING = 0;

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function clean(value: unknown, maxLength = 240) {
  return String(value || "").trim().slice(0, maxLength);
}

export async function POST(request: Request) {
  if (!isDatabaseConfigured) return NextResponse.json({ error: "Ordering is not available yet. Please contact the atelier." }, { status: 503 });
  let body: CheckoutRequest;

  try {
    body = (await request.json()) as CheckoutRequest;
  } catch {
    return NextResponse.json({ error: "Invalid checkout request." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid checkout request." }, { status: 400 });
  }

  const { customer, items, paymentMethod } = body;
  const email = clean(customer?.email, 160);
  const requiredCustomerFields = [
    customer?.name,
    customer?.phone,
    customer?.country,
    customer?.address1,
    customer?.city,
    customer?.region,
    customer?.postalCode
  ];

  if (
    !customer ||
    requiredCustomerFields.some((value) => !String(value || "").trim()) ||
    !isLocale(body?.locale) ||
    (email && !isValidEmail(email)) ||
    paymentMethod !== "cod" ||
    !Array.isArray(items) ||
    items.length === 0 ||
    (body.idempotencyKey && !/^[a-zA-Z0-9_-]{16,100}$/.test(body.idempotencyKey))
  ) {
    return NextResponse.json({ error: "Please provide complete customer and order details." }, { status: 400 });
  }

  const products = getProducts(body.locale);
  const orderItems = items.map((item) => {
    const product = products.find((entry) => entry.id === clean(item?.id, 40));
    const size = product?.sizes.find((entry) => entry.size === clean(item?.size, 10));
    const quantity = Number(item?.quantity);

    if (!product || !size || !Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
      return null;
    }

    return {
      id: product.id,
      name: product.name,
      imageUrl: product.imageUrl,
      size: size.size,
      quantity,
      unitPrice: size.price,
      lineTotal: size.price * quantity
    };
  });

  if (orderItems.some((item) => !item)) {
    return NextResponse.json({ error: "One or more cart items are no longer available." }, { status: 400 });
  }

  const validItems = orderItems.filter((item): item is NonNullable<typeof item> => Boolean(item));
  const subtotal = validItems.reduce((total, item) => total + item.lineTotal, 0);
  const total = subtotal + FREE_SHIPPING;
  const idempotencyKey = body.idempotencyKey || randomUUID();

  try {
    const order = await insertOrder({
      customerName: clean(customer.name),
      customerEmail: email || null,
      customerPhone: clean(customer.phone, 40),
      country: clean(customer.country, 80),
      addressLine1: clean(customer.address1),
      addressLine2: clean(customer.address2) || null,
      city: clean(customer.city, 100),
      region: clean(customer.region, 100),
      postalCode: clean(customer.postalCode, 30),
      items: validItems,
      subtotal,
      deliveryCost: FREE_SHIPPING,
      total,
      idempotencyKey
    });

    try {
      await notifyNewOrder(order);
    } catch (error) {
      console.error("Order notification pipeline failed after order creation");
    }

    return NextResponse.json({
      orderNumber: publicOrderNumber(order),
      paymentMethod: "cod",
      total: order.total,
      message: "We’ve received your order request. Al Andalous will contact you to confirm your order and delivery details."
    });
  } catch (error) {
    console.error("Order creation failed");
    return NextResponse.json({ error: "We could not save your order. Please try again." }, { status: 503 });
  }
}