import { DemoView } from '../../components/DemoLayout'
import type { DemoEntry } from '../types'
import Bad from './Bad'
import Good from './Good'

const meta: Omit<DemoEntry, 'Component'> = {
  id: '03-unknown-instead',
  num: '03',
  group: 'Часть I. any — выключенная проверка',
  title: 'unknown вместо any',
  pain: 'any и unknown оба значат «не знаю тип», но any разрешает всё, а unknown требует сузить.',
}

function UnknownInsteadDemo() {
  return (
    <DemoView entry={meta} bad={<Bad />} good={<Good />}>
      <h3>Правило</h3>
      <p>
        Когда тип неизвестен? Применяйте инструмент — <code>unknown</code>. Он
        принимает любое значение (как <code>any</code>), но <strong>не даёт им пользоваться</strong>{' '}
        до сужения. Это переносит ответственность обратно на компилятор.
      </p>
      <p className="muted">
        Практическое правило: если тянет написать <code>any</code>, почти всегда нужен{' '}
        <code>unknown</code> + проверка.
      </p>
    </DemoView>
  )
}

const demo: DemoEntry = { ...meta, Component: UnknownInsteadDemo }
export default demo
