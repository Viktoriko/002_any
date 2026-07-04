import type { Profile, User } from '../model/user'
import { isNumber, isRecord, isString } from './guards'

/**
 * Мини-валидатор «на границе»: превращает `unknown` в типизированное значение ИЛИ бросает ошибку.
 * Это «parse, don't validate» вручную. В проде ту же идею закрывает schema-библиотека
 * (например, Zod) — глубоко об этом в отдельной статье цикла (#19).
 */
export class ValidationError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'ValidationError'
  }
}

export function parseProfile(value: unknown): Profile {
  if (!isRecord(value)) throw new ValidationError('profile: ожидался объект')
  const { bio, age } = value
  if (!isString(bio)) throw new ValidationError('profile.bio: ожидалась строка')
  if (!isNumber(age)) throw new ValidationError('profile.age: ожидалось число')
  return { bio, age }
}

export function parseUser(value: unknown): User {
  if (!isRecord(value)) throw new ValidationError('user: ожидался объект')
  const { id, name, email, profile } = value
  if (!isNumber(id)) throw new ValidationError('user.id: ожидалось число')
  if (!isString(name)) throw new ValidationError('user.name: ожидалась строка')
  if (!isString(email)) throw new ValidationError('user.email: ожидалась строка')
  return { id, name, email, profile: parseProfile(profile) }
}

export type ParseResult<T> = { ok: true; value: T } | { ok: false; error: string }

/** Безопасная обёртка для UI: без throw, с человекочитаемой ошибкой. */
export function safeParseUser(value: unknown): ParseResult<User> {
  try {
    return { ok: true, value: parseUser(value) }
  } catch (error) {
    return {
      ok: false,
      error: error instanceof ValidationError ? error.message : 'неизвестная ошибка валидации',
    }
  }
}
