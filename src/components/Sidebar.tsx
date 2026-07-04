import { groupedEntries } from '../demos/registry'

// Замените на адрес вашего репозитория после публикации на GitHub.
const REPOSITORY_URL = 'https://github.com/Viktoriko/002_any'

export function Sidebar({ route }: { route: string }) {
  return (
    <aside className="sidebar">
      <a className="sidebar__brand" href="#/">
        any <span className="sidebar__brandbad">❌</span>→<span className="sidebar__brandgood">✅</span>
      </a>
      <p className="sidebar__subtitle">13 сценариев из code review</p>

      <nav className="sidebar__nav">
        {groupedEntries.map(({ group, items }) => (
          <div key={group} className="sidebar__group">
            <p className="sidebar__grouptitle">{group}</p>
            <ul>
              {items.map((d) => (
                <li key={d.id}>
                  <a
                    className={`sidebar__link${route === d.id ? ' is-active' : ''}`}
                    href={`#/${d.id}`}
                  >
                    <span className="sidebar__num">{d.num}</span>
                    <span>{d.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <a className="sidebar__article" href={REPOSITORY_URL} target="_blank" rel="noreferrer">
        GitHub-репозиторий
      </a>
    </aside>
  )
}
