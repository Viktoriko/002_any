import { useState } from 'react'
import { Callout } from '../../components/Callout'
import { ModeRow } from '../../components/ModeRow'
import { fetchUserJson, type Mode } from '../../lib/api'

export default function Bad() {
  const [mode, setMode] = useState<Mode>('valid')
  const [out, setOut] = useState('—')

  function read() {
    // ❌ any отключает проверку: компилятор не видит, что profile бывает null/строкой.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const user: any = fetchUserJson(mode)
    try {
      setOut(`Возраст: ${user.profile.age}`)
    } catch (error) {
      setOut(`💥 ${(error as Error).message} — в проде это белый экран`)
    }
  }

  return (
    <div className="stack">
      <ModeRow mode={mode} setMode={setMode} />
      <button onClick={read}>Прочитать user.profile.age</button>
      <div className="box mono">{out}</div>
      <Callout kind="warn" title="Компилятор молчал">
        С <code>any</code> обращение к любому полю проходит проверку типов. На зловредном ответе
        ошибка проявляется только в рантайме — и уже у пользователя.
      </Callout>
    </div>
  )
}
