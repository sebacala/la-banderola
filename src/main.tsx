import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './app.css'
import App from './App.tsx'
import { PlayerProvider } from './player/PlayerContext'
import { HojasProvider } from './components/Hojas'
import { Arranque } from './components/Arranque'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Arranque>
      <PlayerProvider>
        <HojasProvider>
          <App />
        </HojasProvider>
      </PlayerProvider>
    </Arranque>
  </StrictMode>,
)
