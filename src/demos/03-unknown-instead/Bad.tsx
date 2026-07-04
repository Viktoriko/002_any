import { useState } from 'react'
import { Callout } from '../../components/Callout'
import { ModeRow } from '../../components/ModeRow'
import { fetchUserJson, type Mode } from '../../lib/api'

export default function Bad() {
  const [mode, setMode] = useState<Mode>('valid')
  const [out, setOut] = useState('—')

  function run() {
    // ❌ any разрешает вызвать строковый метод на чём угодно — проверки нет.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const value: any = fetchUserJson(mode)
    try {
      setOut(value.toUpperCase())
    } catch (error) {
      setOut(`💥 ${(error as Error).message}`)
    }
  }

  return (
    <div className="stack">
      <ModeRow mode={mode} setMode={setMode} />
      <button onClick={run}>value.toUpperCase()</button>
      <div className="box mono">{out}</div>
      <Callout kind="warn" title="any разрешает всё">
        <code>value.toUpperCase()</code> компилируется, хотя <code>value</code> может быть
        объектом или <code>null</code>. Ответственность за проверку молча снята с компилятора.
      </Callout>
    </div>
  )
}
