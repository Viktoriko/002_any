/**
 * Переиспользуемые type guards — «кирпичики» сужения `unknown`.
 * Важно: guard должен реально проверять то, что обещает в сигнатуре `value is T`.
 */

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function hasKey<K extends string>(value: unknown, key: K): value is Record<K, unknown> {
  return isRecord(value) && key in value
}

export function isString(value: unknown): value is string {
  return typeof value === 'string'
}

export function isNumber(value: unknown): value is number {
  return typeof value === 'number' && !Number.isNaN(value)
}

export function isNonNull<T>(value: T): value is NonNullable<T> {
  return value !== null && value !== undefined
}
