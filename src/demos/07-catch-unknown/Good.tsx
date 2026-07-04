import { useState } from 'react'
import { Callout } from '../../components/Callout'

function risky(kind: 'error' | 'string'): never {
  if (kind === 'error') throw new Error('соединение разорвано')
  throw 'строка вместо Error'
}

/** ✅ Достаём сообщение из чего угодно, ничего не утверждая. */
export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message
  if (typeof error === 'string') return error
  return 'неизвестная ошибка'
}

export default function Good() {
  const [out, setOut] = useState('—')

  function run(kind: 'error' | 'string') {
    try {
      risky(kind)
    } catch (error: unknown) {
      // error по умолчанию unknown (useUnknownInCatchVariables входит в strict TS).
      setOut(`Поймал: ${getErrorMessage(error)}`)
    }
  }

  return (
    <div className="stack">
      <div className="row">
        <button onClick={() => run('error')}>Бросить Error</button>
        <button onClick={() => run('string')}>Бросить строку</button>
      </div>
      <div className="box mono">{out}</div>
      <Callout kind="good" title="catch (e: unknown)">
        Проверяем <code>instanceof Error</code>, затем строку, затем запасной вариант. Обе
        ситуации обработаны, причина не теряется.
      </Callout>
    </div>
  )
}
