import { useState } from 'react'
import { Callout } from '../../components/Callout'
import { ModeRow } from '../../components/ModeRow'
import { fetchUserRaw, type Mode } from '../../lib/api'
import { safeParseUser } from '../../lib/validate'

export default function Good() {
  const [mode, setMode] = useState<Mode>('valid')
  const [out, setOut] = useState('—')

  function compute() {
    const raw = fetchUserRaw(mode)
    const result = safeParseUser(raw)
    if (!result.ok) {
      setOut(`⛔ Отклонено: ${result.error}`)
      return
    }
    // ✅ Тип User конкретен: строка `result.value.bonus` просто не скомпилировалась бы,
    // поэтому опечатки в имени поля здесь невозможны.
    setOut(`Возраст: ${result.value.profile.age}`)
  }

  return (
    <div className="stack">
      <ModeRow mode={mode} setMode={setMode} />
      <button onClick={compute}>Посчитать по профилю</button>
      <div className="box mono">{out}</div>
      <Callout kind="good" title="Тип не даёт распространиться ошибке">
        У <code>User</code> нет поля <code>bonus</code> — обращение к нему стало бы
        ошибкой компиляции. Никакого «заражения» и тихого <code>NaN</code>.
      </Callout>
    </div>
  )
}
