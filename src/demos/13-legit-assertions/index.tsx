import { DemoView } from '../../components/DemoLayout'
import type { DemoEntry } from '../types'
import Bad from './Bad'
import Good from './Good'

const meta: Omit<DemoEntry, 'Component'> = {
  id: '13-legit-assertions',
  num: '13',
  group: 'Часть IV. Граница приложения',
  title: 'Где утверждения оправданы',
  pain: 'as и ! оправданы, когда за ними стоит инвариант или проверка; порок — утверждение без основания.',
}

function LegitAssertionsDemo() {
  return (
    <DemoView entry={meta} bad={<Bad />} good={<Good />}>
      <h3>Где утверждение уместно</h3>
      <ul>
        <li>
          <code>Object.keys</code>/<code>Object.entries</code> над локальным объектом с замкнутым
          набором ключей (не экспортируется, не дополняется) — язык намеренно отдаёт{' '}
          <code>string[]</code> (это ✅ рядом).
        </li>
        <li><code>as const</code> — сужение к литералам (см. демо 10).</li>
        <li>Фикстуры и моки в тестах, где форма известна и локальна.</li>
        <li>
          Инвариант, который типами не выразить, — через функцию-ассерт с проверкой в рантайме:
          <br />
          <code>function assert(c: unknown, m: string): asserts c &#123; if (!c) throw new Error(m) &#125;</code>
        </li>
        <li>DOM/сторонние API — но после <code>instanceof</code> или проверки, а не слепым <code>as</code>.</li>
      </ul>
      <p>
        Формула для review: наличие <code>as</code> — не порок. Порок — <code>as</code> без
        основания. Если рядом нет комментария, почему это безопасно, скорее всего это «затычка».
      </p>
    </DemoView>
  )
}

const demo: DemoEntry = { ...meta, Component: LegitAssertionsDemo }
export default demo
