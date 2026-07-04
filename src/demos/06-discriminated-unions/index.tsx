import { DemoView } from '../../components/DemoLayout'
import type { DemoEntry } from '../types'
import Bad from './Bad'
import Good from './Good'

const meta: Omit<DemoEntry, 'Component'> = {
  id: '06-discriminated-unions',
  num: '06',
  group: 'Часть II. Сузить, а не утверждать',
  title: 'Discriminated unions',
  pain: 'Флаг + необязательные поля заставляют дописывать ! и as; модель разрешает невозможные состояния.',
}

function DiscriminatedUnionsDemo() {
  return (
    <DemoView entry={meta} bad={<Bad />} good={<Good />}>
      <h3>Моделируй так, чтобы сужение было бесплатным</h3>
      <p>
        Общее поле-дискриминант (<code>status</code>, <code>kind</code>, <code>type</code>)
        связывает вариант с его данными. Тогда компилятор сам сужает тип по проверке
        дискриминанта, и утверждения становятся не нужны.
      </p>
      <p className="muted">
        Часто <code>as</code> и <code>!</code> — симптом того, что тип данных смоделирован
        слишком «свободно».
      </p>
    </DemoView>
  )
}

const demo: DemoEntry = { ...meta, Component: DiscriminatedUnionsDemo }
export default demo
