import { useState } from 'react'
import { Callout } from '../../components/Callout'

// Локальный объект: не экспортируется, не дополняется — набор ключей замкнут.
const FEATURES = { search: true, darkMode: false, beta: true }

export default function Good() {
  const [out, setOut] = useState('—')

  function show() {
    // ✅ Object.keys по контракту возвращает string[] (в рантайме у объекта бывают
    //    лишние ключи). Объект локальный, набор ключей замкнут — здесь as обоснован.
    const keys = Object.keys(FEATURES) as Array<keyof typeof FEATURES>
    const enabled = keys.filter((key) => FEATURES[key])
    setOut(`Включено: ${enabled.join(', ')}`)
  }

  return (
    <div className="stack">
      <button onClick={show}>Включённые фичи</button>
      <div className="box mono">{out}</div>
      <Callout kind="good" title="Обоснованное утверждение">
        Язык намеренно отдаёт <code>string[]</code> у <code>Object.keys</code> — в рантайме у
        объекта бывают лишние ключи. Но объект локальный и его ключи замкнуты (не экспортируется,
        не дополняется), поэтому <code>as Array&lt;keyof typeof FEATURES&gt;</code> — доказуемое
        утверждение, а не догадка.
        Гарантию держим мы, а не компилятор.
      </Callout>
    </div>
  )
}
