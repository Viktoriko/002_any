import { useState } from 'react'
import { Callout } from '../../components/Callout'
import { ModeRow } from '../../components/ModeRow'
import { fetchUserJson, type Mode } from '../../lib/api'

export default function Bad() {
  const [mode, setMode] = useState<Mode>('valid')
  const [card, setCard] = useState<{ name: string; age: number } | null>(null)
  const [error, setError] = useState('')

  function load() {
    // ❌ res.json() статически any — данные с границы попадают внутрь без проверки.
    const raw = fetchUserJson(mode)
    try {
      setCard({ name: raw.name, age: raw.profile.age })
      setError('')
    } catch (err) {
      setError((err as Error).message)
      setCard(null)
    }
  }

  return (
    <div className="stack">
      <ModeRow mode={mode} setMode={setMode} />
      <button onClick={load}>Загрузить профиль</button>
      {card && <div className="box">{card.name}, {card.age} лет</div>}
      {error && <div className="box danger mono">💥 {error}</div>}
      <Callout kind="warn" title="Ловушка res.json()">
        <code>res.json()</code> возвращает <code>any</code>. Данные с границы втекают внутрь без
        единой проверки — и падают на первом же несоответствии формы.
      </Callout>
    </div>
  )
}
