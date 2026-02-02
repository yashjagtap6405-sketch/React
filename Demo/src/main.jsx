import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Demo2 from './Demo2.jsx'
import App from './App.jsx'
import BasicExample from './BasicExample.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <BasicExample />
    <App />
    <Demo2 />


 </StrictMode>,
)
