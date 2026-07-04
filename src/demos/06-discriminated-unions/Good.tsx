import { useState } from 'react'
import { Callout } from '../../components/Callout'
import type { ApiResult, User } from '../../model/user'

const DEMO_USER: User = {
  id: 1,
  name: 'Ада',
  email: 'ada@example.com',
  profile: { bio: 'Любит доказуемые типы', age: 36 },
}

// ✅ Discriminated union: поле-дискриминант status связывает вариант с его данными.
function load(ok: boolean): ApiResult<User> {
  return ok
    ? { status: 'success', data: DEMO_USER }
    : { status: 'error', code: 403, message: 'нет доступа' }
}

export default function Good() {
  const [out, setOut] = useState('—')

  function show(ok: boolean) {
    const result = load(ok)
    // Сужение по status «бесплатно»: в каждой ветке доступны только свои поля.
    if (result.status === 'success') setOut(`Пользователь: ${result.data.name}`)
    else setOut(`Ошибка ${result.code}: ${result.message}`)
  }

  return (
    <div className="stack">
      <div className="row">
        <button onClick={() => show(true)}>Успех</button>
        <button onClick={() => show(false)}>Ошибка</button>
      </div>
      <div className="box mono">{out}</div>
      <Callout kind="good" title="Дискриминант вместо !">
        <code>result.data</code> доступен только в ветке <code>success</code>, а{' '}
        <code>message</code> — только в <code>error</code>. Невозможные состояния теперь
        невыразимы, и <code>!</code> не нужен.
      </Callout>
    </div>
  )
}
