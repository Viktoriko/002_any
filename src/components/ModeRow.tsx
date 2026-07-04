import type { Mode } from '../lib/api'

/** Переключатель формы ответа «сервера»: корректный ↔ зловредный. */
export function ModeRow({ mode, setMode }: { mode: Mode; setMode: (m: Mode) => void }) {
  return (
    <div className="row">
      <span className="muted">Ответ сервера:</span>
      <button className={mode === 'valid' ? 'primary' : ''} onClick={() => setMode('valid')}>
        корректный
      </button>
      <button className={mode === 'malformed' ? 'primary' : ''} onClick={() => setMode('malformed')}>
        зловредный
      </button>
    </div>
  )
}
