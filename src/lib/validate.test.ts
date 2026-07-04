import { describe, it, expect } from 'vitest'
import { parseUser, safeParseUser, ValidationError } from './validate'

const valid = {
  id: 1,
  name: 'Ада',
  email: 'ada@example.com',
  profile: { bio: 'био', age: 36 },
}

describe('parseUser — валидация на границе', () => {
  it('пропускает корректные данные', () => {
    expect(parseUser(valid)).toEqual(valid)
  })

  it('бросает ValidationError на не-объекте', () => {
    expect(() => parseUser('строка')).toThrow(ValidationError)
    expect(() => parseUser(null)).toThrow(/user/)
  })

  it('бросает на неверном типе поля', () => {
    expect(() => parseUser({ ...valid, id: '1' })).toThrow(/id/)
    expect(() => parseUser({ ...valid, name: 42 })).toThrow(/name/)
  })

  it('бросает на некорректном profile', () => {
    expect(() => parseUser({ ...valid, profile: null })).toThrow(/profile/)
  })
})

describe('safeParseUser — без throw', () => {
  it('ok=true и типизированное значение на корректных данных', () => {
    const result = safeParseUser(valid)
    expect(result.ok).toBe(true)
    if (result.ok) expect(result.value.profile.age).toBe(36)
  })

  it('ok=false и человекочитаемая ошибка на зловредных данных', () => {
    const result = safeParseUser({ id: 2, name: 'Боб', email: 'b@e.com', profile: null })
    expect(result.ok).toBe(false)
    if (!result.ok) expect(result.error).toMatch(/profile/)
  })
})
