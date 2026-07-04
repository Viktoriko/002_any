import { useState } from 'react'
import { Callout } from '../../components/Callout'
import type { User } from '../../model/user'

const DEMO_USER: User = {
  id: 1,
  name: 'Ада',
  email: 'ada@example.com',
  profile: { bio: 'Любит доказуемые типы', age: 36 },
}

// ❌ «Плоский» результат: флаг + необязательные поля. Компилятор не связывает
// ok=false с отсутствием data, поэтому приходится дописывать `!`.
interface LooseResult {
  ok: boolean
  data?: User
  error?: string
}

function load(ok: boolean): LooseResult {
  return ok ? { ok: true, data: DEMO_USER } : { ok: false, error: 'нет доступа' }
}

export default function Bad() {
  const [out, setOut] = useState('—')

  function show(ok: boolean) {
    const result = load(ok)
    try {
      // ! утверждает, что data есть — но при ok=false это undefined.
      setOut(`Пользователь: ${result.data!.name}`)
    } catch (error) {
      setOut(`💥 ${(error as Error).message}`)
    }
  }

  return (
    <div className="stack">
      <div className="row">
        <button onClick={() => show(true)}>Успех</button>
        <button onClick={() => show(false)}>Ошибка</button>
      </div>
      <div className="box mono">{out}</div>
      <Callout kind="warn" title="Флаг + optional + !">
        Тип допускает <code>ok: false</code> вместе с <code>data</code> и наоборот. Компилятор
        не видит связи, и её «чинят» оператором <code>!</code> — прямо до первого падения.
      </Callout>
    </div>
  )
}
