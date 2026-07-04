import type { ComponentType } from 'react'

/** Одна демо-страница: метаданные + сам компонент (пара ❌/✅). */
export interface DemoEntry {
  /** slug для хеш-роутинга, напр. '01-any-disables' */
  id: string
  /** номер для отображения, напр. '01' */
  num: string
  /** группа-блок, напр. 'Часть I. any — выключенная проверка' */
  group: string
  /** заголовок демо */
  title: string
  /** короткое описание боли (выводится в callout) */
  pain: string
  Component: ComponentType
}
