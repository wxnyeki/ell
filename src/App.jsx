import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useRef } from 'react'
import Home from './pages/Home'
import Yes from './pages/Yes'
import No from './pages/No'
import Final from './pages/Final'
import './App.css'

// Global audio context shared across pages so music continues on Final page
export const globalAudio = { ref: null }

function App() {
  const audioRef = useRef(null)
  globalAudio.ref = audioRef

  return (
    <BrowserRouter>
      {/* Single persistent audio element lives at app level — survives page changes */}
      <audio ref={audioRef} preload="auto" loop style={{ display: 'none' }} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/yes" element={<Yes />} />
        <Route path="/no" element={<No />} />
        <Route path="/final" element={<Final />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
