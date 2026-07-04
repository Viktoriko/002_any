import { useState } from 'react'
import { Callout } from '../../components/Callout'
import { ModeRow } from '../../components/ModeRow'
import { fetchUserJson, type Mode } from '../../lib/api'

export default function Bad() {
  const [mode, setMode] = useState<Mode>('valid')
  const [out, setOut] = useState('—')

  function compute() {
    // ❌ any «заразителен»: любое выражение с ним тоже any. Компилятор пропустил
    // несуществующее поле bonus — и даже на корректных данных получаем тихий NaN.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data: any = fetchUserJson(mode)
    try {
      const total = data.profile.age + data.bonus
      setOut(`Итого: ${total}`)
    } catch (error) {
      setOut(`💥 ${(error as Error).message}`)
    }
  }

  return (
    <div className="stack">
      <ModeRow mode={mode} setMode={setMode} />
      <button onClick={compute}>Посчитать age + bonus</button>
      <div className="box mono">{out}</div>
      <Callout kind="warn" title="Тихий NaN на корректных данных">
        Поля <code>bonus</code> не существует, но <code>any</code> это скрыл. Результат — тоже{' '}
        <code>any</code>, поэтому и дальше по коду типы «гаснут», а ошибка утекает в UI как{' '}
        <code>NaN</code>.
      </Callout>
    </div>
  )
}
