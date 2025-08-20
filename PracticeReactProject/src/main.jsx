import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  // to avoid errors
  <StrictMode>
    {/* parent component as  here other different components are 
    created and called in app.jsx  we can add tags here only but  for  standart and readabily we made components 
    and called only parent component here */}

    <App />
  </StrictMode>,
)
