import { calculateTotalPrice } from './index';

describe('calculateTotalPrice', () => {
  test('no discount for quantity < 10', () => {
    expect(calculateTotalPrice(10, 5)).toBe(50);
    expect(calculateTotalPrice(10.99, 5)).toBe(54.95);
  });

  test('10% discount for quantity >= 10 and < 20', () => {
    expect(calculateTotalPrice(10, 10)).toBe(90); // 10 * 10 * 0.9
    expect(calculateTotalPrice(10, 15)).toBe(135); // 10 * 15 * 0.9
    expect(calculateTotalPrice(10, 19)).toBe(171); // 10 * 19 * 0.9
  });

  test('20% discount for quantity >= 20', () => {
    expect(calculateTotalPrice(10, 20)).toBe(160); // 10 * 20 * 0.8
    expect(calculateTotalPrice(10, 25)).toBe(200); // 10 * 25 * 0.8
  });

  test('boundary values', () => {
    expect(calculateTotalPrice(10, 9)).toBe(90); // no discount
    expect(calculateTotalPrice(10, 10)).toBe(90); // 10% discount
    expect(calculateTotalPrice(10, 19)).toBe(171); // 10% discount
    expect(calculateTotalPrice(10, 20)).toBe(160); // 20% discount
  });

  test('edge cases', () => {
    expect(calculateTotalPrice(0, 5)).toBe(0);
    expect(calculateTotalPrice(10, 0)).toBe(0);
    expect(calculateTotalPrice(10, 1)).toBe(10);
  });

  test('large numbers', () => {
    expect(calculateTotalPrice(1000000, 1000000)).toBe(800000000000); // 20% discount
  });

  test('throws error for negative price', () => {
    expect(() => calculateTotalPrice(-10, 5)).toThrow('Invalid input: price and quantity must be non-negative finite numbers');
  });

  test('throws error for negative quantity', () => {
    expect(() => calculateTotalPrice(10, -5)).toThrow('Invalid input: price and quantity must be non-negative finite numbers');
  });

  test('throws error for non-finite price', () => {
    expect(() => calculateTotalPrice(Infinity, 5)).toThrow('Invalid input: price and quantity must be non-negative finite numbers');
    expect(() => calculateTotalPrice(NaN, 5)).toThrow('Invalid input: price and quantity must be non-negative finite numbers');
  });

  test('throws error for non-finite quantity', () => {
    expect(() => calculateTotalPrice(10, Infinity)).toThrow('Invalid input: price and quantity must be non-negative finite numbers');
    expect(() => calculateTotalPrice(10, NaN)).toThrow('Invalid input: price and quantity must be non-negative finite numbers');
  });
});