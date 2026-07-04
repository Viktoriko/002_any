import { useState } from 'react'
import { Callout } from '../../components/Callout'

// ❌ Без as const массив расширяется до string[], литералы теряются.
const STATUSES = ['idle', 'loading', 'done']

// Ключ — просто string, поэтому пропуск метки не ловится компилятором.
const LABELS: Record<string, string> = {
  idle: 'Ожидание',
  loading: 'Загрузка',
  // забыли done — и никто не подсказал
}

export default function Bad() {
  const [status, setStatus] = useState<string>('idle')

  return (
    <div className="stack">
      <label>
        Статус
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </label>
      <div className="box mono">Метка: {LABELS[status] ?? '(нет метки)'}</div>
      <Callout kind="warn" title="Литералы потеряны">
        Тип <code>STATUSES[number]</code> — просто <code>string</code>. Значит, полнота{' '}
        <code>LABELS</code> не проверяется: выберите <code>done</code> — метки нет.
      </Callout>
    </div>
  )
}
