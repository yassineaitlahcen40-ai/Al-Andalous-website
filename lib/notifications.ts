import { Resend } from "resend";
import twilio from "twilio";

import { formatOrderNumber } from "@/lib/db";
import type { OrderRecord } from "@/lib/order-types";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" };
    return entities[character];
  });
}

function orderUrl() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  return siteUrl ? `${siteUrl.replace(/\/$/, "")}/admin/orders` : "/admin/orders";
}

function orderSummary(order: OrderRecord) {
  return order.items
    .map((item) => `${item.name} | Size: ${item.size} | Qty: ${item.quantity} | ${item.lineTotal} MAD`)
    .join("\n");
}

export async function notifyNewOrder(order: OrderRecord) {
  const failures: string[] = [];
  const orderCode = formatOrderNumber(order.orderNumber);

  if (process.env.RESEND_API_KEY && process.env.ADMIN_NOTIFICATION_EMAIL) {
    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: process.env.NOTIFICATION_FROM_EMAIL || "Al Andalous <onboarding@resend.dev>",
        to: process.env.ADMIN_NOTIFICATION_EMAIL,
        subject: `New Al Andalous order ${orderCode}`,
        html: `<h1>New Cash on Delivery order</h1><p><strong>Order:</strong> ${escapeHtml(orderCode)}</p><p><strong>Customer:</strong> ${escapeHtml(order.customerName)}</p><p><strong>Phone:</strong> ${escapeHtml(order.customerPhone)}</p><p><strong>City:</strong> ${escapeHtml(order.city)}</p><p><strong>Address:</strong> ${escapeHtml(order.addressLine1)} ${escapeHtml(order.addressLine2 || "")}, ${escapeHtml(order.region)}, ${escapeHtml(order.postalCode)}</p><p><strong>Items:</strong><br>${order.items.map((item) => `${escapeHtml(item.name)} | Size: ${escapeHtml(item.size)} | Qty: ${item.quantity} | ${item.lineTotal} MAD`).join("<br>")}</p><p><strong>Total:</strong> ${order.total} MAD</p><p><strong>Payment:</strong> Cash on Delivery</p><p><a href="${escapeHtml(`${orderUrl()}/${order.id}`)}">Open order in admin</a></p>`
      });
    } catch (error) {
      console.error("Order email notification failed", error);
      failures.push("email");
    }
  }

  const hasTwilio = process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_FROM_NUMBER && process.env.ADMIN_NOTIFICATION_PHONE;
  if (hasTwilio) {
    try {
      const accountSid = process.env.TWILIO_ACCOUNT_SID;
      const authToken = process.env.TWILIO_AUTH_TOKEN;
      const fromNumber = process.env.TWILIO_FROM_NUMBER;
      const phone = process.env.ADMIN_NOTIFICATION_PHONE;
      if (!accountSid || !authToken || !fromNumber || !phone) {
        throw new Error("Twilio notification variables are incomplete.");
      }
      const client = twilio(accountSid, authToken);
      const body = `NEW ALANDALOUS ORDER\nOrder: ${orderCode}\nCustomer: ${order.customerName}\nPhone: ${order.customerPhone}\nCity: ${order.city}\nTotal: ${order.total} MAD\nPayment: Cash on Delivery\nOpen: ${orderUrl()}/${order.id}`;
      await client.messages.create({ from: fromNumber, to: phone, body });
    } catch (error) {
      console.error("Order phone notification failed", error);
      failures.push("phone");
    }
  }

  if (failures.length) {
    console.error(`New order ${orderCode} notification failures: ${failures.join(", ")}`);
  }

  return { failures };
}

export { orderSummary };