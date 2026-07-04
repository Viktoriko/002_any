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

export default function Good() {
  const [out, setOut] = useState('—')

  function show(id: number) {
    // ✅ Проверяем результат вместо утверждения.
    const user = users.get(id)
    if (!user) {
      setOut(`Пользователь ${id} не найден`)
      return
    }
    setOut(`Имя: ${user.name}`)
  }

  return (
    <div className="stack">
      <div className="row">
        <button onClick={() => show(1)}>id = 1 (есть)</button>
        <button onClick={() => show(99)}>id = 99 (нет)</button>
      </div>
      <div className="box mono">{out}</div>
      <Callout kind="good" title="Ветвление вместо !">
        Отсутствие обработано явно. Тот же принцип для массивов: с{' '}
        <code>noUncheckedIndexedAccess</code> тип <code>arr[i]</code> — это{' '}
        <code>T | undefined</code>, что заставляет проверить границы.
      </Callout>
    </div>
  )
}
