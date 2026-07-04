import { DemoView } from '../../components/DemoLayout'
import type { DemoEntry } from '../types'
import Bad from './Bad'
import Good from './Good'

const meta: Omit<DemoEntry, 'Component'> = {
  id: '07-catch-unknown',
  num: '07',
  group: 'Часть II. Сузить, а не утверждать',
  title: 'catch (e: unknown)',
  pain: 'Ошибку в catch считают Error и пишут e.message — но бросить можно что угодно.',
}

function CatchUnknownDemo() {
  return (
    <DemoView entry={meta} bad={<Bad />} good={<Good />}>
      <h3>Ошибка — тоже unknown</h3>
      <p>
        В TypeScript 6 переменная <code>catch</code> по умолчанию имеет тип <code>unknown</code>
        {' '}(флаг <code>useUnknownInCatchVariables</code> входит в strict). Это не придирка: в
        JS <code>throw</code> принимает любое значение, и надёжный код обрабатывает не только{' '}
        <code>Error</code>.
      </p>
      <p className="muted">
        Удобно завести общий <code>getErrorMessage(e: unknown)</code> и звать его во всех{' '}
        <code>catch</code>.
      </p>
    </DemoView>
  )
}

const demo: DemoEntry = { ...meta, Component: CatchUnknownDemo }
export default demo
