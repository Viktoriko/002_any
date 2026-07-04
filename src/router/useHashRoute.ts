import { useSyncExternalStore } from 'react'

/**
 * Крошечный хеш-роутер на `useSyncExternalStore`: подписывается на событие
 * `hashchange` у window и отдаёт текущий маршрут — часть после `#/`.
 */
function subscribe(callback: () => void): () => void {
  window.addEventListener('hashchange', callback)
  return () => window.removeEventListener('hashchange', callback)
}

function getSnapshot(): string {
  // '#/01-any-disables' -> '01-any-disables'; '' / '#' -> ''
  return window.location.hash.replace(/^#\/?/, '')
}

export function useHashRoute(): string {
  return useSyncExternalStore(subscribe, getSnapshot, () => '')
}

export function navigate(id: string): void {
  window.location.hash = id ? `#/${id}` : '#/'
}
