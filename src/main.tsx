import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles/global.css'

// ✅ В духе статьи: вместо `document.getElementById('root')!` — явная проверка
// инварианта с понятной ошибкой. Non-null `!` здесь не нужен.
const rootElement = document.getElementById('root')
if (!rootElement) {
  throw new Error('Не найден корневой элемент #root')
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
