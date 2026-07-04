import { describe, it, expect, afterEach } from 'vitest'
import { render, cleanup } from '@testing-library/react'
import type { ComponentType } from 'react'
import { demos } from './registry'

// Крашащий код спрятан за кликами, поэтому монтирование каждого демо должно быть безопасным.
afterEach(cleanup)

describe('Смоук: каждое демо монтируется без ошибок', () => {
  for (const demo of demos) {
    it(`${demo.num} — ${demo.title}`, () => {
      const Component: ComponentType = demo.Component
      expect(() => render(<Component />)).not.toThrow()
    })
  }
})
