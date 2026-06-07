import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import Print from './Print.tsx'

const isPrint = new URLSearchParams(window.location.search).get('print') === '1';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isPrint ? <Print /> : <App />}
  </StrictMode>,
)
