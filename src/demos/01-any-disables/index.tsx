import { DemoView } from '../../components/DemoLayout'
import type { DemoEntry } from '../types'
import Bad from './Bad'
import Good from './Good'

const meta: Omit<DemoEntry, 'Component'> = {
  id: '01-any-disables',
  num: '01',
  group: 'Часть I. any — выключенная проверка',
  title: 'any отключает проверки',
  pain: 'any разрешает любое обращение к полям — ошибка всплывает не при компиляции, а в рантайме.',
}

function AnyDisablesDemo() {
  return (
    <DemoView entry={meta} bad={<Bad />} good={<Good />}>
      <h3>Механика</h3>
      <p>
        <code>any</code> совместим почти с любым типом в обе стороны (кроме <code>never</code>),
        поэтому компилятор перестаёт проверять значение целиком: доступ к несуществующим полям, вызовы несуществующих методов — всё
        «проходит». Это не тип, а выключенная в этом месте проверка.
      </p>
      <p className="muted">
        Переключите ответ на «зловредный» и нажмите кнопку: ❌ падает в рантайме, ✅ отклоняет
        данные на границе.
      </p>
    </DemoView>
  )
}

const demo: DemoEntry = { ...meta, Component: AnyDisablesDemo }
export default demo
