import { describe, it, expect } from 'vitest'
import { hasKey, isNonNull, isNumber, isRecord, isString } from './guards'

describe('guards — чистые проверки для сужения unknown', () => {
  it('isRecord отличает объект от null/массива/примитива', () => {
    expect(isRecord({})).toBe(true)
    expect(isRecord({ a: 1 })).toBe(true)
    expect(isRecord(null)).toBe(false)
    expect(isRecord([])).toBe(false)
    expect(isRecord('x')).toBe(false)
  })

  it('hasKey проверяет наличие ключа только у объектов', () => {
    expect(hasKey({ a: 1 }, 'a')).toBe(true)
    expect(hasKey({ a: 1 }, 'b')).toBe(false)
    expect(hasKey(null, 'a')).toBe(false)
  })

  it('isString / isNumber проверяют примитивы', () => {
    expect(isString('a')).toBe(true)
    expect(isString(1)).toBe(false)
    expect(isNumber(1)).toBe(true)
    expect(isNumber(Number.NaN)).toBe(false)
    expect(isNumber('1')).toBe(false)
  })

  it('isNonNull отсеивает null и undefined', () => {
    expect(isNonNull(0)).toBe(true)
    expect(isNonNull('')).toBe(true)
    expect(isNonNull(null)).toBe(false)
    expect(isNonNull(undefined)).toBe(false)
  })
})
