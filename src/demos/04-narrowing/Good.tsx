import { useState } from 'react'
import { Callout } from '../../components/Callout'
import { Picker } from './Bad'

type Mixed = string | number | Date

export default function Good() {
  const [value, setValue] = useState<Mixed>('привет')
  const [out, setOut] = useState('—')

  function format() {
    // ✅ Сужаем встроенными средствами — каждая ветка типобезопасна.
    if (typeof value === 'string') setOut(value.toUpperCase())
    else if (typeof value === 'number') setOut(value.toFixed(2))
    else setOut(value.toISOString())
  }

  return (
    <div className="stack">
      <Picker setValue={setValue} />
      <button onClick={format}>Форматировать по типу</button>
      <div className="box mono">{out}</div>
      <Callout kind="good" title="typeof / instanceof">
        Внутри каждой ветки TypeScript знает конкретный тип, поэтому доступны только корректные
        методы. Ни одного утверждения — только проверки, которые есть и в рантайме.
      </Callout>
    </div>
  )
}
