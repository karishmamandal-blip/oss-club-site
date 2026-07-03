import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* BrowserRouter wraps the whole app so every page can use <Link> and routes */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
