import { NavLink, Link } from 'react-router-dom'
import { Bot, Home, Info, MessageCircle } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'

const navItems = [
  { to: '/', key: 'home', icon: Home, end: true },
  { to: '/chat', key: 'chat', icon: MessageCircle },
  { to: '/about', key: 'about', icon: Info },
]

export default function Navbar() {
  const { text: ui } = useLanguage()

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#05030a]/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-lg shadow-fuchsia-900/40">
            <Bot className="h-5 w-5 text-white" />
          </span>
          <span dir="ltr" className="text-base font-extrabold tracking-tight text-white">
            CHAT<span className="text-fuchsia-400">'</span>FOU
          </span>
        </Link>

        <div className="flex items-center gap-1 rounded-2xl border border-white/10 bg-white/[0.04] p-1">
          {navItems.map(({ to, key, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition sm:px-3.5 sm:text-sm ${
                  isActive
                    ? 'bg-gradient-to-r from-violet-500/80 to-fuchsia-500/80 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`
              }
            >
              <Icon className="h-3.5 w-3.5" />
              {ui.nav[key]}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  )
}
