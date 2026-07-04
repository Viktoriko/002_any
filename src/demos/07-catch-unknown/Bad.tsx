import { useState } from 'react'
import { Callout } from '../../components/Callout'

function risky(kind: 'error' | 'string'): never {
  if (kind === 'error') throw new Error('соединение разорвано')
  // В реальном коде бросают не только Error: строки, объекты, отклонённые промисы.
  throw 'строка вместо Error'
}

export default function Bad() {
  const [out, setOut] = useState('—')

  function run(kind: 'error' | 'string') {
    try {
      risky(kind)
    } catch (error) {
      // ❌ Утверждаем, что поймали Error. Для строки .message === undefined.
      setOut(`Поймал: ${(error as Error).message}`)
    }
  }

  return (
    <div className="stack">
      <div className="row">
        <button onClick={() => run('error')}>Бросить Error</button>
        <button onClick={() => run('string')}>Бросить строку</button>
      </div>
      <div className="box mono">{out}</div>
      <Callout kind="warn" title="e as Error лжёт">
        В <code>catch</code> может прийти что угодно. Утверждение <code>e as Error</code> ломается
        на строке: <code>.message</code> превращается в <code>undefined</code>, и настоящая
        причина теряется.
      </Callout>
    </div>
  )
}
