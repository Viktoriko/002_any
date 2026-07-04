/** Доменные типы приложения — то, с чем работает код ВНУТРИ границы. */

export interface Profile {
  bio: string
  age: number
}

export interface User {
  id: number
  name: string
  email: string
  profile: Profile
}

/**
 * Пример discriminated union (демо 06): вместо необязательных полей и `as`
 * моделируем варианты явно, и сужение по `status` становится «бесплатным».
 */
export type ApiResult<T> =
  | { status: 'success'; data: T }
  | { status: 'error'; code: number; message: string }
