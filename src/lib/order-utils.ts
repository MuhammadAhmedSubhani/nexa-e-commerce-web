export const ORDER_STATUSES = ["PROCESSING", "PACKED", "SHIPPED", "DELIVERED", "CANCELLED"] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

const allowedTransitions: Record<OrderStatus, readonly OrderStatus[]> = {
  PROCESSING: ["PACKED", "CANCELLED"],
  PACKED: ["SHIPPED", "CANCELLED"],
  SHIPPED: ["DELIVERED"],
  DELIVERED: [],
  CANCELLED: [],
};

export function canTransitionOrderStatus(current: string, next: string): boolean {
  if (!ORDER_STATUSES.includes(current as OrderStatus) || !ORDER_STATUSES.includes(next as OrderStatus)) return false;
  return allowedTransitions[current as OrderStatus].includes(next as OrderStatus);
}

export function getNextOrderStatuses(current: string): OrderStatus[] {
  return ORDER_STATUSES.includes(current as OrderStatus) ? [...allowedTransitions[current as OrderStatus]] : [];
}
