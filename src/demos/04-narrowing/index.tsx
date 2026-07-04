import { DemoView } from '../../components/DemoLayout'
import type { DemoEntry } from '../types'
import Bad from './Bad'
import Good from './Good'

const meta: Omit<DemoEntry, 'Component'> = {
  id: '04-narrowing',
  num: '04',
  group: 'Часть II. Сузить, а не утверждать',
  title: 'Встроенное сужение',
  pain: 'Тип объединения «прожимают» через as вместо typeof / in / instanceof — и падают на другой ветке.',
}

function NarrowingDemo() {
  return (
    <DemoView entry={meta} bad={<Bad />} good={<Good />}>
      <h3>Инструменты сужения</h3>
      <p>
        <code>typeof</code> (примитивы), <code>instanceof</code> (классы), <code>in</code>{' '}
        (наличие свойства), проверки на <code>null</code>/<code>undefined</code>, сравнение с
        литералом. Все они работают и в рантайме, поэтому тип после проверки — правда, а не
        обещание.
      </p>
    </DemoView>
  )
}

const demo: DemoEntry = { ...meta, Component: NarrowingDemo }
export default demo
