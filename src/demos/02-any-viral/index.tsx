import { DemoView } from '../../components/DemoLayout'
import type { DemoEntry } from '../types'
import Bad from './Bad'
import Good from './Good'

const meta: Omit<DemoEntry, 'Component'> = {
  id: '02-any-viral',
  num: '02',
  group: 'Часть I. any — выключенная проверка',
  title: 'any заразителен',
  pain: 'Значение any растекается: результат операций тоже any, и типы молча гаснут дальше по коду.',
}

function AnyViralDemo() {
  return (
    <DemoView entry={meta} bad={<Bad />} good={<Good />}>
      <h3>Механика</h3>
      <p>
        Любое выражение с участием <code>any</code> само становится <code>any</code>: результат
        присваивания, возврата функции, арифметики. Одна «затычка» гасит проверки не в одной
        строке, а по всей цепочке, куда утекает значение.
      </p>
      <p className="muted">Здесь даже на корректных данных ❌ выдаёт NaN из-за несуществующего поля.</p>
    </DemoView>
  )
}

const demo: DemoEntry = { ...meta, Component: AnyViralDemo }
export default demo
