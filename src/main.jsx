import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from './Context/ThemeContext'
import { FavoriteProvider } from './Context/FavoriteContext'
import './css/index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <ThemeProvider>
      <FavoriteProvider>
        <App />
      </FavoriteProvider>
    </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
)
