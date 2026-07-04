import { useState } from 'react'
import { Callout } from '../../components/Callout'
import { ModeRow } from '../../components/ModeRow'
import { fetchUserRaw, type Mode } from '../../lib/api'
import { isNumber, isRecord, isString } from '../../lib/guards'
import type { User } from '../../model/user'

// ✅ Полный guard: проверяет ровно то, что обещает сигнатурой.
export function isUser(value: unknown): value is User {
  if (!isRecord(value)) return false
  if (!isNumber(value.id) || !isString(value.name) || !isString(value.email)) return false
  const profile = value.profile
  return isRecord(profile) && isString(profile.bio) && isNumber(profile.age)
}

export default function Good() {
  const [mode, setMode] = useState<Mode>('valid')
  const [out, setOut] = useState('—')

  function read() {
    const raw = fetchUserRaw(mode)
    setOut(isUser(raw) ? `Био: ${raw.profile.bio}` : 'Это не User — данные отклонены')
  }

  return (
    <div className="stack">
      <ModeRow mode={mode} setMode={setMode} />
      <button onClick={read}>Прочитать через guard</button>
      <div className="box mono">{out}</div>
      <Callout kind="good" title="Проверка == обещание">
        <code>isUser</code> проверяет все поля, которые обещает тип. После него доступ к{' '}
        <code>raw.profile.bio</code> безопасен и в компиляции, и в рантайме.
      </Callout>
    </div>
  )
}
