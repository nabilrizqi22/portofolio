import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import GlobalDinamika from './GlobalDinamika.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GlobalDinamika />
  </StrictMode>,
)
