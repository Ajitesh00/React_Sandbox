import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AddContext from './AddContext.jsx'
import NewContext from './NewContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AddContext>
    <NewContext>
      <App />
    </NewContext>
    </AddContext>
  </StrictMode>,
)
