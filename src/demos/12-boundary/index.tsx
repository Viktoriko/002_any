import { DemoView } from '../../components/DemoLayout'
import type { DemoEntry } from '../types'
import Bad from './Bad'
import Good from './Good'

const meta: Omit<DemoEntry, 'Component'> = {
  id: '12-boundary',
  num: '12',
  group: 'Часть IV. Граница приложения',
  title: 'Данные извне — это unknown',
  pain: 'Данные из сети/JSON приходят как any и используются без проверки формы прямо в коде.',
}

function BoundaryDemo() {
  return (
    <DemoView entry={meta} bad={<Bad />} good={<Good />}>
      <h3>Проверяй один раз — на входе</h3>
      <p>
        Всё, что приходит извне (<code>res.json()</code>, <code>JSON.parse</code>,{' '}
        <code>localStorage</code>, сообщения <code>postMessage</code>), по-настоящему имеет тип{' '}
        <code>unknown</code>. Провалидируйте это на границе один раз — и дальше по коду работайте
        с конкретным типом без утверждений.
      </p>
      <p className="muted">
        Валидатор — обычная функция, поэтому он покрыт тестами (<code>validate</code>): корректные
        данные проходят, зловредные отклоняются.
      </p>
    </DemoView>
  )
}

const demo: DemoEntry = { ...meta, Component: BoundaryDemo }
export default demo
