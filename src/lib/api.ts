/**
 * Фейковый источник данных «из сети». Ключевая идея: снаружи приходит `unknown`,
 * и он может быть «зловредным» (не той формы). Режим передаётся аргументом, чтобы в демо
 * наглядно уронить ❌-версию и увидеть, как устоит ✅-версия.
 */

export type Mode = 'valid' | 'malformed'

const VALID = {
  id: 1,
  name: 'Ада',
  email: 'ada@example.com',
  profile: { bio: 'Любит доказуемые типы', age: 36 },
}

// Намеренно «зловредные» ответы: не та форма, чужие типы полей, null, не-объект.
const MALFORMED: readonly unknown[] = [
  'сервис вернул строку с ошибкой',
  { id: '1', name: 42 },
  { id: 2, name: 'Боб', email: 'bob@example.com', profile: null },
  null,
]

function payload(mode: Mode): unknown {
  if (mode === 'valid') return VALID
  return MALFORMED[Math.floor(Math.random() * MALFORMED.length)]
}

/**
 * Ловушка из демо 12: `res.json()` статически типизирован как `any`, из-за чего
 * компилятор молчит на любом обращении к полям. Здесь мы это моделируем.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function fetchUserJson(mode: Mode = 'valid'): any {
  return payload(mode)
}

/** Граница: те же данные, но тип `unknown` — обязывает проверить форму. */
export function fetchUserRaw(mode: Mode = 'valid'): unknown {
  return payload(mode)
}
