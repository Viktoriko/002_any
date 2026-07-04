import { DemoView } from '../../components/DemoLayout'
import type { DemoEntry } from '../types'
import Bad from './Bad'
import Good from './Good'

const meta: Omit<DemoEntry, 'Component'> = {
  id: '11-non-null',
  num: '11',
  group: 'Часть III. Утверждения, которые лгут',
  title: 'Non-null оператор !',
  pain: 'Оператор ! убирает null/undefined из типа, но не из рантайма — падение лишь откладывается.',
}

function NonNullDemo() {
  return (
    <DemoView entry={meta} bad={<Bad />} good={<Good />}>
      <h3>Чем заменить !</h3>
      <ul>
        <li>Явная проверка и ранний выход (как в ✅).</li>
        <li>Опциональная цепочка <code>?.</code> и <code>??</code> для значений по умолчанию.</li>
        <li>Инвариант: если отсутствие — это баг, бросьте понятную ошибку функцией-ассертом.</li>
        <li><code>noUncheckedIndexedAccess</code> — чтобы доступ по индексу сам напоминал про <code>undefined</code>.</li>
      </ul>
    </DemoView>
  )
}

const demo: DemoEntry = { ...meta, Component: NonNullDemo }
export default demo
