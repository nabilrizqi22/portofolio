import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import CoffeeShop from './CoffeeShop.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CoffeeShop />
  </StrictMode>,
)
