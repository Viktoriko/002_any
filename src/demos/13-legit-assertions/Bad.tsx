import { useState } from 'react'
import { Callout } from '../../components/Callout'

// «Роли» приходят извне и могут содержать какие угодно ключи.
const roles: Record<string, number> = { admin: 1, user: 2, guest: 3 }

export default function Bad() {
  const [out, setOut] = useState('—')

  function show() {
    // ❌ Утверждаем узкий union, хотя ключи объекта не контролируем.
    const keys = Object.keys(roles) as Array<'admin' | 'user'>
    // Тип обещает массив только из 'admin' | 'user', но в рантайме есть и 'guest'.
    setOut(keys.join(', '))
  }

  return (
    <div className="stack">
      <button onClick={show}>Object.keys(roles)</button>
      <div className="box mono">{out}</div>
      <Callout kind="warn" title="Утверждение без основания">
        Вывод — <code>admin, user, guest</code>, хотя тип обещал массив только из{' '}
        <code>'admin' | 'user'</code>. Ключи объекта — обычные строки, мы их не контролируем, и{' '}
        <code>as</code> здесь просто соврал.
      </Callout>
    </div>
  )
}
