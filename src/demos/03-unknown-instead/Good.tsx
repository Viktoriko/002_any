import { useState } from 'react'
import { Callout } from '../../components/Callout'
import { ModeRow } from '../../components/ModeRow'
import { fetchUserRaw, type Mode } from '../../lib/api'

export default function Good() {
  const [mode, setMode] = useState<Mode>('valid')
  const [out, setOut] = useState('—')

  function run() {
    // ✅ unknown: тот же «не знаю тип», но метод нельзя вызвать без сужения.
    const value: unknown = fetchUserRaw(mode)
    // value.toUpperCase() — ошибка компиляции: 'value' is of type 'unknown'.
    setOut(typeof value === 'string' ? value.toUpperCase() : '(это не строка — сначала сузьте тип)')
  }

  return (
    <div className="stack">
      <ModeRow mode={mode} setMode={setMode} />
      <button onClick={run}>value.toUpperCase()</button>
      <div className="box mono">{out}</div>
      <Callout kind="good" title="unknown требует доказать тип">
        До проверки <code>typeof value === 'string'</code> компилятор запрещает любые операции
        над <code>unknown</code>. Крашу неоткуда взяться: либо сузили, либо не трогаем.
      </Callout>
    </div>
  )
}
