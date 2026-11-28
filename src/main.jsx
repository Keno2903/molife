import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './app.jsx'
import './styles.css'

const root = document.getElementById('root')
const { page, article } = document.body.dataset
const app = <App page={page} article={article} />

if (root.firstElementChild) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
