import { calculateTotalPrice } from './index';

describe('calculateTotalPrice - Extended Tests', () => {
  test('mixed fractional and integer inputs', () => {
    expect(calculateTotalPrice(10.5, 10)).toBe(94.5); // 10.5 * 10 * 0.9
    expect(calculateTotalPrice(10, 10.5)).toBe(94.5); // 10 * 10.5 * 0.9
    expect(calculateTotalPrice(15.75, 20)).toBe(252); // 15.75 * 20 * 0.8
  });

  test('high precision calculations', () => {
    expect(calculateTotalPrice(1.23456789, 10)).toBeCloseTo(11.11111101, 8); // 1.23456789 * 10 * 0.9
    expect(calculateTotalPrice(9.87654321, 20)).toBeCloseTo(158.02469136, 8); // 9.87654321 * 20 * 0.8
  });

  test('very large quantities', () => {
    expect(calculateTotalPrice(1, 1000000)).toBe(800000); // 1 * 1000000 * 0.8
    expect(calculateTotalPrice(0.1, 2000000)).toBe(160000); // 0.1 * 2000000 * 0.8
  });

  test('very small prices with large quantities', () => {
    expect(calculateTotalPrice(0.0001, 10000)).toBe(0.8); // 0.0001 * 10000 * 0.8
    expect(calculateTotalPrice(0.00001, 100000)).toBe(0.8); // 0.00001 * 100000 * 0.8
  });

  test('discount boundary with floating point', () => {
    expect(calculateTotalPrice(10, 9.999999)).toBeCloseTo(99.99999, 5); // no discount
    expect(calculateTotalPrice(10, 10.000001)).toBeCloseTo(90.000009, 5); // 10% discount
    expect(calculateTotalPrice(10, 19.999999)).toBeCloseTo(179.999991, 5); // 10% discount
    expect(calculateTotalPrice(10, 20.000001)).toBeCloseTo(160.000008, 5); // 20% discount
  });

  test('extreme large numbers', () => {
    expect(calculateTotalPrice(1e12, 1e6)).toBe(8e17); // 1e12 * 1e6 * 0.8
    expect(calculateTotalPrice(1e6, 1e12)).toBe(8e17); // same
  });

  test('fractional discounts application', () => {
    expect(calculateTotalPrice(100, 5)).toBe(500); // no discount
    expect(calculateTotalPrice(100, 10)).toBe(900); // 10% off
    expect(calculateTotalPrice(100, 15)).toBe(1350); // 10% off
    expect(calculateTotalPrice(100, 20)).toBe(1600); // 20% off
    expect(calculateTotalPrice(100, 25)).toBe(2000); // 20% off
  });

  test('edge case: quantity exactly at boundaries', () => {
    expect(calculateTotalPrice(50, 9)).toBe(450); // < 10
    expect(calculateTotalPrice(50, 10)).toBe(450); // >= 10
    expect(calculateTotalPrice(50, 19)).toBe(855); // < 20
    expect(calculateTotalPrice(50, 20)).toBe(800); // >= 20
  });

  test('zero and minimal values', () => {
    expect(calculateTotalPrice(0.0000001, 1)).toBe(0.0000001);
    expect(calculateTotalPrice(1, 0.0000001)).toBe(0.0000001); // 1 * 0.0000001 * 1
  });

  test('throws for invalid inputs in extended cases', () => {
    expect(() => calculateTotalPrice(-0.0001, 5)).toThrow();
    expect(() => calculateTotalPrice(10, -0.0001)).toThrow();
    expect(() => calculateTotalPrice(NaN, 5)).toThrow();
    expect(() => calculateTotalPrice(10, NaN)).toThrow();
    expect(() => calculateTotalPrice(Infinity, 5)).toThrow();
    expect(() => calculateTotalPrice(10, Infinity)).toThrow();
  });
});