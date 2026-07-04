import { useState } from 'react'
import { Callout } from '../../components/Callout'

type ColorToken = 'primary' | 'danger'
type RGB = [number, number, number]

// ✅ satisfies проверяет соответствие типу, НЕ расширяя вывод.
// Ключи — конечный union, поэтому проверяется ещё и полнота набора.
const palette = {
  primary: '#6366f1',
  danger: [220, 38, 38],
} satisfies Record<ColorToken, string | RGB>

export default function Good() {
  const [out, setOut] = useState('—')

  function show() {
    // primary выведен как string, danger — как RGB; лишних утверждений не нужно.
    setOut(palette.primary.toUpperCase())
  }

  return (
    <div className="stack">
      <button onClick={show}>primary.toUpperCase()</button>
      <div className="box mono">{out}</div>
      <Callout kind="good" title="satisfies проверяет и сохраняет тип">
        Форма проверена по <code>Record&lt;ColorToken, string | RGB&gt;</code>, но{' '}
        <code>primary</code> остался <code>string</code>. Забытый или лишний токен — ошибка
        компиляции, а не <code>undefined</code> при обращении.
      </Callout>
    </div>
  )
}
