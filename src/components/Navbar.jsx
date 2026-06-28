import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

function Navbar({ onReserveClick }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  const links = [
    { to: '/', label: 'Inventory' },
    { to: '/configure', label: 'Configure' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-bg/90 backdrop-blur-md border-b border-line' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 md:px-10 h-18 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-display font-semibold text-lg tracking-tight">
          <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
            <path d="M9 9L16 23L23 9" stroke="#7DF9C4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          VeloX
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium transition-colors ${
                location.pathname === link.to ? 'text-text' : 'text-muted hover:text-text'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={onReserveClick}
            className="text-sm font-medium bg-accent text-bg px-4 py-2 rounded-full hover:bg-accent-dim transition-colors"
          >
            Reserve Test Drive
          </button>
        </div>

        <button className="md:hidden text-text" onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle menu">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden bg-bg border-t border-line px-6 py-5 flex flex-col gap-4">
          {links.map((link) => (
            <Link key={link.to} to={link.to} className="text-sm font-medium text-text">
              {link.label}
            </Link>
          ))}
          <button
            onClick={() => {
              setMenuOpen(false)
              onReserveClick()
            }}
            className="text-sm font-medium bg-accent text-bg px-4 py-2.5 rounded-full text-center"
          >
            Reserve Test Drive
          </button>
        </div>
      )}
    </header>
  )
}

export default Navbar
