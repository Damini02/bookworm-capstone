// Utility helpers

/** Format a number as Indian Rupee currency */
export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Add n business days (Mon–Fri) to a date */
export function addBusinessDays(date: Date, days: number): Date {
  const result = new Date(date);
  let added = 0;
  while (added < days) {
    result.setDate(result.getDate() + 1);
    const day = result.getDay();
    if (day !== 0 && day !== 6) added++;
  }
  return result;
}

/** Format a date string as "12 Jan 2025" */
export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/** Returns true if the order was placed less than 48 hours ago */
export function isCancellable(createdAt: string): boolean {
  const created = new Date(createdAt).getTime();
  const now = Date.now();
  return now - created < 48 * 60 * 60 * 1000;
}

/** Returns the estimated delivery date string (+5 business days from order) */
export function estimatedDelivery(createdAt?: string): string {
  const base = createdAt ? new Date(createdAt) : new Date();
  const delivery = addBusinessDays(base, 5);
  return delivery.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/** Mask all but last 4 digits of a card number */
export function maskCard(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  return `****-****-****-${digits.slice(-4)}`;
}
