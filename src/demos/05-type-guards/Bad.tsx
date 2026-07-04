import { useState } from 'react'
import { Callout } from '../../components/Callout'
import { ModeRow } from '../../components/ModeRow'
import { fetchUserRaw, type Mode } from '../../lib/api'
import { isRecord } from '../../lib/guards'
import type { User } from '../../model/user'

// ❌ Guard, который ЛЖЁТ: обещает User, а проверяет только наличие id.
function isUserLying(value: unknown): value is User {
  return isRecord(value) && 'id' in value
}

export default function Bad() {
  const [mode, setMode] = useState<Mode>('valid')
  const [out, setOut] = useState('—')

  function read() {
    const raw = fetchUserRaw(mode)
    if (isUserLying(raw)) {
      // Компилятор поверил guard'у и считает raw полноценным User.
      try {
        setOut(`Био: ${raw.profile.bio}`)
      } catch (error) {
        setOut(`💥 ${(error as Error).message}`)
      }
    } else {
      setOut('Это не похоже на User')
    }
  }

  return (
    <div className="stack">
      <ModeRow mode={mode} setMode={setMode} />
      <button onClick={read}>Прочитать через guard</button>
      <div className="box mono">{out}</div>
      <Callout kind="warn" title="Guard, который врёт">
        Сигнатура <code>value is User</code> — это обещание компилятору. Если проверка внутри
        слабее обещания, guard просто переносит <code>any</code>-проблему на шаг дальше.
      </Callout>
    </div>
  )
}
