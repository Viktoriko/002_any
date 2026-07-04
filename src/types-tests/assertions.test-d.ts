import { expectTypeOf } from 'vitest'
import { isUser } from '../demos/05-type-guards/Good'
import type { ApiResult, User } from '../model/user'

// Эти файлы (*.test-d.ts) проверяются компилятором (`tsc`), а не запускаются как рантайм-тесты.
// Они фиксируют поведение типов: где ошибка ДОЛЖНА быть, стоит @ts-expect-error.

// unknown нельзя использовать без сужения
function checkUnknown(value: unknown) {
  // @ts-expect-error unknown не имеет метода toUpperCase до сужения
  value.toUpperCase()
  if (typeof value === 'string') {
    expectTypeOf(value).toEqualTypeOf<string>()
  }
}

// any отключает проверки — любое обращение проходит и остаётся any
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function checkAny(value: any) {
  expectTypeOf(value.whatever.deeply.nested).toBeAny()
}

// полноценный guard сужает unknown до User
function checkGuard(value: unknown) {
  if (isUser(value)) {
    expectTypeOf(value).toEqualTypeOf<User>()
  }
}

// discriminated union сужается по дискриминанту
function checkUnion(result: ApiResult<User>) {
  if (result.status === 'success') {
    expectTypeOf(result.data).toEqualTypeOf<User>()
    // @ts-expect-error в ветке success нет поля message
    const _m = result.message
    void _m
  }
}

// satisfies сохраняет конкретный тип значения и (с конечным union ключей) проверяет полноту
type ColorToken = 'primary' | 'danger'
type RGB = [number, number, number]
const palette = {
  primary: '#6366f1',
  danger: [220, 38, 38],
} satisfies Record<ColorToken, string | RGB>
expectTypeOf(palette.primary).toEqualTypeOf<string>()
// @ts-expect-error лишний/несуществующий ключ — ошибка компиляции, а не undefined
const _typo = palette.primry
void _typo

// as const даёт union литералов
const STATUSES = ['idle', 'loading', 'done'] as const
type Status = (typeof STATUSES)[number]
expectTypeOf<Status>().toEqualTypeOf<'idle' | 'loading' | 'done'>()

void checkUnknown
void checkAny
void checkGuard
void checkUnion
