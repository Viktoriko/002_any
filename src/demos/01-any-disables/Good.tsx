import { useState } from 'react'
import { Callout } from '../../components/Callout'
import { ModeRow } from '../../components/ModeRow'
import { fetchUserRaw, type Mode } from '../../lib/api'
import { safeParseUser } from '../../lib/validate'

export default function Good() {
  const [mode, setMode] = useState<Mode>('valid')
  const [out, setOut] = useState('—')

  function read() {
    // ✅ unknown обязывает проверить форму до обращения к полям.
    const raw = fetchUserRaw(mode)
    const result = safeParseUser(raw)
    setOut(result.ok ? `Возраст: ${result.value.profile.age}` : `⛔ Отклонено: ${result.error}`)
  }

  return (
    <div className="stack">
      <ModeRow mode={mode} setMode={setMode} />
      <button onClick={read}>Прочитать user.profile.age</button>
      <div className="box mono">{out}</div>
      <Callout kind="good" title="Ошибка поймана на границе">
        <code>unknown</code> + валидация: зловредные данные отклонены с понятным сообщением, а
        не роняют экран. Внутри границы — уже типизированный <code>User</code>.
      </Callout>
    </div>
  )
}
