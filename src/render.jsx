import { renderToString } from 'react-dom/server'
import { App } from './app.jsx'

export function renderPage({ page, article }) {
  return renderToString(<App page={page} article={article} />)
}
