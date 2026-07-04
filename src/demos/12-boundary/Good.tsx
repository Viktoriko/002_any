import { useState } from 'react'
import { Callout } from '../../components/Callout'
import { ModeRow } from '../../components/ModeRow'
import { fetchUserRaw, type Mode } from '../../lib/api'
import { safeParseUser } from '../../lib/validate'
import type { User } from '../../model/user'

export default function Good() {
  const [mode, setMode] = useState<Mode>('valid')
  const [user, setUser] = useState<User | null>(null)
  const [error, setError] = useState('')

  function load() {
    const raw = fetchUserRaw(mode) // unknown
    const result = safeParseUser(raw) // валидация на границе
    if (result.ok) {
      setUser(result.value)
      setError('')
    } else {
      setUser(null)
      setError(result.error)
    }
  }

  return (
    <div className="stack">
      <ModeRow mode={mode} setMode={setMode} />
      <button onClick={load}>Загрузить профиль</button>
      {user && (
        <div className="box">
          <strong>{user.name}</strong> · {user.email}
          <br />
          {user.profile.bio} ({user.profile.age})
        </div>
      )}
      {error && <div className="box danger mono">⛔ Данные отклонены: {error}</div>}
      <Callout kind="good" title="unknown → валидация → типизированный результат">
        На границе тип <code>unknown</code>; дальше — <code>safeParseUser</code>. Внутри
        приложения уже настоящий <code>User</code>, а зловредный ответ отклонён с понятной
        причиной. В проде эту роль берёт schema-библиотека (Zod) — подробно в статье цикла #19.
      </Callout>
    </div>
  )
}
