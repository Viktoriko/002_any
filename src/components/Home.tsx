import { groupedEntries } from '../demos/registry'

export function Home() {
  return (
    <div className="home">
      <p className="home__eyebrow">Playground к статье · TypeScript 6 + React 19.2</p>
      <h1 className="home__title">
        Точно ли здесь нужен <span className="home__accent">any</span>?
      </h1>
      <p className="home__subtitle">13 сценариев из TypeScript-код-ревью</p>

      <blockquote className="home__thesis">
        Типы — это проверяемые обещания о данных. Непроверенные <code>any</code>, <code>as</code>{' '}
        и <code>!</code> это обещание не доказывают — они лишь позволяют компилятору принять его
        без проверки. Если тип неизвестен — это <code>unknown</code> и сужение; если известен, но
        невиден компилятору — это type guard, валидация или контролируемый инвариант, а не слепое
        утверждение.
      </blockquote>

      <p>
        Прежде чем «заглушить» тип, ответьте: я <strong>знаю</strong> форму данных и могу её{' '}
        <strong>доказать</strong> компилятору — или просто <strong>утверждаю</strong>? Откуда
        данные — из моего кода или <strong>извне</strong> (сеть, JSON, storage)? Каждая
        страница слева — пара <strong>❌ Плохо (any / as / !)</strong> и{' '}
        <strong>✅ Хорошо</strong>: «плохая» версия компилируется, но ломается на зловредных
        данных, «хорошая» — устоит.
      </p>

      <div className="home__groups">
        {groupedEntries.map(({ group, items }) => (
          <section key={group} className="home__group">
            <h2>{group}</h2>
            <ul>
              {items.map((d) => (
                <li key={d.id}>
                  <a href={`#/${d.id}`}>
                    <span className="home__num">{d.num}</span> {d.title}
                  </a>
                  <span className="home__pain"> — {d.pain}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <p className="home__footnote">
        Опирается на TypeScript Handbook (Narrowing, <code>unknown</code>, <code>satisfies</code>)
        и строгие дефолты TypeScript 6 (strict по умолчанию, <code>catch</code> как{' '}
        <code>unknown</code>).
      </p>
    </div>
  )
}
