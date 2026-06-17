import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

function initRender(mountId, RootComponent) {
  const el = document.getElementById(mountId)
  if (!el) return null
  const root = createRoot(el)
  return root.render(
    <StrictMode>
      <RootComponent />
    </StrictMode>,
  )
}

initRender('root', App)
