import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import QuickStart from "./practice/QuickStart.tsx";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QuickStart />
  </StrictMode>,
)
