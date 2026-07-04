import { useState } from 'react'
import { Callout } from '../../components/Callout'

// ✅ as const фиксирует литералы и делает структуру readonly.
const STATUSES = ['idle', 'loading', 'done'] as const
type Status = (typeof STATUSES)[number] // 'idle' | 'loading' | 'done'

// Значение из <select> приходит как string; сужаем его проверкой, без as.
function isStatus(value: string): value is Status {
  return STATUSES.some((s) => s === value)
}

// Ключи — это union, поэтому пропуск метки — ошибка компиляции.
const LABELS: Record<Status, string> = {
  idle: 'Ожидание',
  loading: 'Загрузка',
  done: 'Готово',
}

export default function Good() {
  const [status, setStatus] = useState<Status>('idle')

  return (
    <div className="stack">
      <label>
        Статус
        <select
          value={status}
          onChange={(e) => {
            const value = e.target.value
            if (isStatus(value)) setStatus(value)
          }}
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </label>
      <div className="box mono">Метка: {LABELS[status]}</div>
      <Callout kind="good" title="as const — «хорошее» утверждение">
        Оно не лжёт о форме, а <em>сужает</em> к литералам и <code>readonly</code>. Union{' '}
        <code>Status</code> даёт исчерпывающую проверку <code>LABELS</code> и автодополнение.
      </Callout>
    </div>
  )
}
