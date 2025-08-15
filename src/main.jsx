import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import TempleCounter from './TempleCounter'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <TempleCounter/>
  </StrictMode>,
)
