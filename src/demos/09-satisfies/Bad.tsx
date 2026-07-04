import { useState } from 'react'
import { Callout } from '../../components/Callout'

// ❌ as расширяет тип до аннотации: конкретика значений теряется.
const palette = {
  primary: '#6366f1',
  danger: [220, 38, 38],
} as Record<string, string | number[]>

export default function Bad() {
  const [out, setOut] = useState('—')

  function show() {
    // primary теперь string | number[], поэтому нужен ещё один as — утверждения плодятся.
    setOut((palette.primary as string).toUpperCase())
  }

  return (
    <div className="stack">
      <button onClick={show}>primary.toUpperCase()</button>
      <div className="box mono">{out}</div>
      <Callout kind="warn" title="as плодит as">
        После <code>as Record&lt;string, …&gt;</code> тип <code>primary</code> расширился, а
        ключи перестали проверяться (опечатка <code>palette.primry</code> дала бы{' '}
        <code>undefined</code>). Чтобы вызвать строковый метод, приходится утверждать снова.
      </Callout>
    </div>
  )
}
