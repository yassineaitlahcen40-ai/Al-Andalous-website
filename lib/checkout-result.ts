export function isSavedOrderResponse(response: { ok: boolean }, result: { orderNumber?: unknown; total?: unknown }): result is { orderNumber: string; total: number } {
  return response.ok && typeof result.orderNumber === "string" && result.orderNumber.length > 0 && typeof result.total === "number" && Number.isFinite(result.total);
}
