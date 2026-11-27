import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'About Us', path: '/about' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Testimonials', path: '/#testimonials' },
  { label: 'Career', path: '/career' },
  { label: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="relative">
      <div className="hidden lg:flex items-center gap-7">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `text-[15px] font-medium transition-colors duration-200 hover:text-orange-400 ${
                isActive && !item.path.includes('#') ? 'text-orange-400' : 'text-white/90'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
        <a
          href="tel:+918090212521"
          className="ml-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold shadow-lg shadow-orange-500/25 transition-all"
        >
          <Phone className="w-4 h-4" />
          Call Now
        </a>
      </div>

      <button
        className="lg:hidden p-2 text-white"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {open && (
        <div className="absolute top-full right-0 mt-2 w-64 bg-[#0B1A33] rounded-2xl shadow-2xl border border-white/10 py-3 z-50 lg:hidden">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block px-5 py-2.5 text-sm font-medium transition-colors ${
                  isActive && !item.path.includes('#') ? 'text-orange-400 bg-white/5' : 'text-white/90 hover:bg-white/5'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="px-5 pt-3 pb-1">
            <a
              href="tel:+918090212521"
              className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-full bg-orange-500 text-white text-sm font-semibold"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
