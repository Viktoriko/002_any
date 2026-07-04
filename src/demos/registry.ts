import type { DemoEntry } from './types'
import d01 from './01-any-disables'
import d02 from './02-any-viral'
import d03 from './03-unknown-instead'
import d04 from './04-narrowing'
import d05 from './05-type-guards'
import d06 from './06-discriminated-unions'
import d07 from './07-catch-unknown'
import d08 from './08-as-lies'
import d09 from './09-satisfies'
import d10 from './10-as-const'
import d11 from './11-non-null'
import d12 from './12-boundary'
import d13 from './13-legit-assertions'

export const demos: DemoEntry[] = [
  d01, d02, d03, d04, d05, d06, d07, d08, d09, d10, d11, d12, d13,
]

/** Порядок Частей в том виде, как они идут в массиве demos. */
export const groupOrder: string[] = [...new Set(demos.map((d) => d.group))]

/**
 * Части с их демо в порядке следования. Тотальная модель без индексного доступа:
 * `groupedEntries[i].items` всегда есть, поэтому `undefined` не возникает
 * (ровно тот приём из демо 06 — моделируй так, чтобы доступ был безопасен).
 */
export const groupedEntries: { group: string; items: DemoEntry[] }[] = groupOrder.map((group) => ({
  group,
  items: demos.filter((d) => d.group === group),
}))
