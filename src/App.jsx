import { Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import About from './pages/About'
import Chat from './pages/Chat'
import Home from './pages/Home'
import { useLanguage } from './hooks/useLanguage'

export default function App() {
  const { text: ui } = useLanguage()

  return (
    <div className="relative flex min-h-screen flex-col">
      <Navbar />

      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      <footer className="border-t border-white/10 px-4 py-6 text-center text-xs text-slate-500">
        {ui.footer}
      </footer>
    </div>
  )
}
