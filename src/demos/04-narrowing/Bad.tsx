import { useState } from 'react'
import { Callout } from '../../components/Callout'

// Значение, тип которого известен лишь как объединение: string | number | Date.
type Mixed = string | number | Date

export default function Bad() {
  const [value, setValue] = useState<Mixed>('привет')
  const [out, setOut] = useState('—')

  function format() {
    try {
      // ❌ Утверждаем, что это строка, вместо проверки. На числе/дате — крах.
      setOut((value as string).toUpperCase())
    } catch (error) {
      setOut(`💥 ${(error as Error).message}`)
    }
  }

  return (
    <div className="stack">
      <Picker setValue={setValue} />
      <button onClick={format}>Форматировать как строку</button>
      <div className="box mono">{out}</div>
      <Callout kind="warn" title="as вместо проверки">
        <code>value as string</code> не проверяет значение — просто затыкает компилятор. Для
        числа или даты метода <code>toUpperCase</code> нет, и это падение в рантайме.
      </Callout>
    </div>
  )
}

export function Picker({ setValue }: { setValue: (v: Mixed) => void }) {
  return (
    <div className="row">
      <span className="muted">Значение:</span>
      <button onClick={() => setValue('привет')}>строка</button>
      <button onClick={() => setValue(42.5)}>число</button>
      <button onClick={() => setValue(new Date())}>дата</button>
    </div>
  )
}
