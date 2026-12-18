import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './app.css'
import App from './App.tsx'
import { PlayerProvider } from './player/PlayerContext'
import { HojasProvider } from './components/Hojas'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PlayerProvider>
      <HojasProvider>
        <App />
      </HojasProvider>
    </PlayerProvider>
  </StrictMode>,
)
