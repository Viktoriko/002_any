import { DemoView } from '../../components/DemoLayout'
import type { DemoEntry } from '../types'
import Bad from './Bad'
import Good from './Good'

const meta: Omit<DemoEntry, 'Component'> = {
  id: '05-type-guards',
  num: '05',
  group: 'Часть II. Сузить, а не утверждать',
  title: 'Пользовательские type guards',
  pain: 'Guard с сигнатурой «value is T», который проверяет меньше, чем обещает, — это тот же any.',
}

function TypeGuardsDemo() {
  return (
    <DemoView entry={meta} bad={<Bad />} good={<Good />}>
      <h3>Ответственность guard'а</h3>
      <p>
        Возвращаемый тип <code>value is T</code> — это утверждение, которому компилятор
        <strong> доверяет</strong>. Поэтому guard обязан проверить всё, что заявляет.
        Лживый guard не решает проблему, а маскирует её.
      </p>
      <p className="muted">
        Guard тестируется как чистая функция — см. тесты <code>guards</code>.
      </p>
    </DemoView>
  )
}

const demo: DemoEntry = { ...meta, Component: TypeGuardsDemo }
export default demo
