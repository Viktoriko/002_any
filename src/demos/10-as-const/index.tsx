import { DemoView } from '../../components/DemoLayout'
import type { DemoEntry } from '../types'
import Bad from './Bad'
import Good from './Good'

const meta: Omit<DemoEntry, 'Component'> = {
  id: '10-as-const',
  num: '10',
  group: 'Часть III. Утверждения, которые лгут',
  title: 'as const',
  pain: 'as const путают с as T; на деле это легитимное сужение к литералам, а не «ложь» о типе.',
}

function AsConstDemo() {
  return (
    <DemoView entry={meta} bad={<Bad />} good={<Good />}>
      <h3>Не всякое as одинаково</h3>
      <p>
        <code>as const</code> не навязывает произвольный тип — он <strong>сужает</strong>{' '}
        значение к его литералам и делает его <code>readonly</code>. Оно ничего не скрывает, а наоборот добавляет точности (union-типы, исчерпывающие
        проверки, ключи для <code>satisfies</code>).
      </p>
    </DemoView>
  )
}

const demo: DemoEntry = { ...meta, Component: AsConstDemo }
export default demo
