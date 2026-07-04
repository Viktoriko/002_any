import { DemoView } from '../../components/DemoLayout'
import type { DemoEntry } from '../types'
import Bad from './Bad'
import Good from './Good'

const meta: Omit<DemoEntry, 'Component'> = {
  id: '09-satisfies',
  num: '09',
  group: 'Часть III. Утверждения, которые лгут',
  title: 'satisfies вместо as',
  pain: 'as навязывает тип и теряет конкретику значений; satisfies проверяет форму, сохраняя вывод.',
}

function SatisfiesDemo() {
  return (
    <DemoView entry={meta} bad={<Bad />} good={<Good />}>
      <h3>Когда нужен satisfies</h3>
      <p>
        Хочется одновременно <strong>проверить</strong>, что объект соответствует типу, и{' '}
        <strong>сохранить</strong> точный вывод (конкретные ключи и типы значений) — это{' '}
        <code>satisfies</code> (с TypeScript 4.9). Конфиги, палитры, карты роутов — его типичные
        места.
      </p>
    </DemoView>
  )
}

const demo: DemoEntry = { ...meta, Component: SatisfiesDemo }
export default demo
