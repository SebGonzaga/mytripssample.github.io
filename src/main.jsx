import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import ErrorBoundary from './ErrorBoundary.jsx'
import './styles/index.css'
import './styles/animations.css'
import { LOCAL_FAVICON, LOCAL_LOGO } from './data/site'

// browser-tab icon: your favicon file if provided, otherwise your logo file, otherwise the one in index.html
const tabIcon = LOCAL_FAVICON || LOCAL_LOGO
if (tabIcon) {
  let l = document.querySelector('link[rel~="icon"]')
  if (!l) { l = document.createElement('link'); l.rel = 'icon'; document.head.appendChild(l) }
  l.href = tabIcon
}
createRoot(document.getElementById('root')).render(<ErrorBoundary><App /></ErrorBoundary>)
