import { describe, it, expect } from 'vitest';
import { formatPrice, isCancellable, estimatedDelivery, maskCard, addBusinessDays, formatDate } from '../../utils/helpers';

describe('formatPrice', () => {
  it('formats 499 as ₹499', () => {
    expect(formatPrice(499)).toContain('499');
  });
  it('formats 1000 as ₹1,000', () => {
    expect(formatPrice(1000)).toContain('1,000');
  });
});

describe('isCancellable', () => {
  it('returns true for an order placed 1 hour ago', () => {
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    expect(isCancellable(oneHourAgo)).toBe(true);
  });
  it('returns false for an order placed 49 hours ago', () => {
    const old = new Date(Date.now() - 49 * 60 * 60 * 1000).toISOString();
    expect(isCancellable(old)).toBe(false);
  });
});

describe('maskCard', () => {
  it('returns last 4 digits masked', () => {
    expect(maskCard('4111111111111234')).toBe('****-****-****-1234');
  });
});

describe('addBusinessDays', () => {
  it('skips weekends correctly', () => {
    // Monday + 5 business days = next Monday
    const monday = new Date('2025-01-06'); // Known Monday
    const result = addBusinessDays(monday, 5);
    expect(result.getDay()).toBe(1); // Should land on a Monday
  });
});

describe('formatDate', () => {
  it('returns a formatted date string', () => {
    const result = formatDate('2025-01-15T10:00:00');
    expect(result).toContain('2025');
    expect(result).toContain('15');
  });
});
