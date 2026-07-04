import { useState } from 'react'
import { Callout } from '../../components/Callout'
import type { User } from '../../model/user'

interface LegacyUser {
  fullName: string
  years: number
}

const legacy: LegacyUser = { fullName: 'Ада Лавлейс', years: 36 }

export default function Bad() {
  const [out, setOut] = useState('—')

  function show() {
    // ❌ Двойное утверждение прожимает несовместимые формы. Компилятор молчит,
    // хотя у legacy нет ни name, ни profile.
    const user = legacy as unknown as User
    try {
      setOut(`Имя: ${user.name.toUpperCase()}`)
    } catch (error) {
      setOut(`💥 ${(error as Error).message} (user.name === undefined)`)
    }
  }

  return (
    <div className="stack">
      <button onClick={show}>Показать имя</button>
      <div className="box mono">{out}</div>
      <Callout kind="warn" title="as не преобразует и не проверяет">
        <code>as</code> лишь меняет мнение компилятора о типе. Значение остаётся прежним:{' '}
        <code>user.name</code> в рантайме <code>undefined</code>. Двойное{' '}
        <code>as unknown as T</code> — сигнал, что типы вообще несовместимы.
      </Callout>
    </div>
  )
}
