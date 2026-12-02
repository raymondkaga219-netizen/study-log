import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.tsx'
// import QuickStart from "./practice/QuickStart.tsx";
import StudyLogApp from './studylog/StudyLogApp.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <QuickStart /> */}
    <StudyLogApp />
  </StrictMode>,
)
