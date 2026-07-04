import { useState } from 'react'
import { Callout } from '../../components/Callout'
import type { User } from '../../model/user'

interface LegacyUser {
  fullName: string
  years: number
}

const legacy: LegacyUser = { fullName: 'Ада Лавлейс', years: 36 }

// ✅ Явное преобразование одной формы в другую — компилятор проверит каждое поле.
function toUser(source: LegacyUser): User {
  return {
    id: 0,
    name: source.fullName,
    email: '',
    profile: { bio: '', age: source.years },
  }
}

export default function Good() {
  const [out, setOut] = useState('—')

  function show() {
    const user = toUser(legacy)
    setOut(`Имя: ${user.name.toUpperCase()}`)
  }

  return (
    <div className="stack">
      <button onClick={show}>Показать имя</button>
      <div className="box mono">{out}</div>
      <Callout kind="good" title="Преобразование вместо утверждения">
        Функция <code>toUser</code> строит нужную форму явно. Забудешь или опечатаешь поле —
        ошибка компиляции, а не <code>undefined</code> в проде.
      </Callout>
    </div>
  )
}
