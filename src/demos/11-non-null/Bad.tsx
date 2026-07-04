import { useState } from 'react'
import { Callout } from '../../components/Callout'
import type { User } from '../../model/user'

const DEMO_USER: User = {
  id: 1,
  name: 'Ада',
  email: 'ada@example.com',
  profile: { bio: 'Любит доказуемые типы', age: 36 },
}

const users = new Map<number, User>([[1, DEMO_USER]])

export default function Bad() {
  const [out, setOut] = useState('—')

  function show(id: number) {
    try {
      // ❌ ! утверждает, что ключ есть. Для отсутствующего id — undefined.name → крах.
      setOut(`Имя: ${users.get(id)!.name}`)
    } catch (error) {
      setOut(`💥 ${(error as Error).message}`)
    }
  }

  return (
    <div className="stack">
      <div className="row">
        <button onClick={() => show(1)}>id = 1 (есть)</button>
        <button onClick={() => show(99)}>id = 99 (нет)</button>
      </div>
      <div className="box mono">{out}</div>
      <Callout kind="warn" title="! убирает undefined только из типа">
        <code>Map.get</code> возвращает <code>User | undefined</code>. Оператор{' '}
        <code>!</code> вычёркивает <code>undefined</code> из типа, но не из рантайма — и на
        отсутствующем ключе всё падает.
      </Callout>
    </div>
  )
}
