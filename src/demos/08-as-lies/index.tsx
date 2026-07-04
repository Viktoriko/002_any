import { DemoView } from '../../components/DemoLayout'
import type { DemoEntry } from '../types'
import Bad from './Bad'
import Good from './Good'

const meta: Omit<DemoEntry, 'Component'> = {
  id: '08-as-lies',
  num: '08',
  group: 'Часть III. Утверждения, которые лгут',
  title: 'as ничего не проверяет',
  pain: 'as меняет мнение компилятора, но не значение; данные не той формы молча ломаются в рантайме.',
}

function AsLiesDemo() {
  return (
    <DemoView entry={meta} bad={<Bad />} good={<Good />}>
      <h3>Механика</h3>
      <p>
        Утверждение типа (<code>value as T</code>) — это обещание «доверься мне». Оно не
        конвертирует данные и не проверяет их в рантайме. Особенно опасны <code>as any</code> и
        двойное <code>as unknown as T</code>: ими прожимают заведомо несовместимые типы.
      </p>
      <p className="muted">Нужно преобразование — пишите его явной функцией; нужна проверка — guard/валидация.</p>
    </DemoView>
  )
}

const demo: DemoEntry = { ...meta, Component: AsLiesDemo }
export default demo
