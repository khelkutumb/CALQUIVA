import { describe, expect, it } from 'vitest'
import { calculateEmi, discountPrice, percentage } from './math'

describe('percentage', () => {
  it('calculates a percentage', () => expect(percentage(45, 60)).toBe(75))
  it('rejects a zero total', () => expect(() => percentage(5, 0)).toThrow())
})

describe('discountPrice', () => {
  it('returns the price after discount', () => expect(discountPrice(1000, 15)).toBe(850))
  it('accepts a full discount', () => expect(discountPrice(100, 100)).toBe(0))
  it('rejects a discount outside 0–100', () => expect(() => discountPrice(100, 120)).toThrow())
})

describe('calculateEmi', () => {
  it('calculates a zero-interest loan', () => expect(calculateEmi(12000, 0, 12)).toBe(1000))
  it('calculates a positive-interest loan', () => expect(calculateEmi(100000, 12, 12)).toBeCloseTo(8884.8789, 3))
  it('rejects invalid loan terms', () => expect(() => calculateEmi(100000, 8, 0)).toThrow())
})
