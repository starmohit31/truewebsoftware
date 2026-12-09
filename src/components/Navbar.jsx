
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Phone, ChevronDown, ArrowUpRight } from 'lucide-react'
import { services } from '../data/services'

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Testimonials', path: '/testimonials' },
  { label: 'Career', path: '/career' },
  { label: 'Contact', path: '/contact' },
]

const navLinkClass = ({ isActive }) =>
  `text-[15px] font-medium transition-colors duration-200 hover:text-orange-400 ${
    isActive ? 'text-orange-400' : 'text-white/90'
  }`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)

  const closeMobileMenu = () => {
    setOpen(false)
    setMobileServicesOpen(false)
  }

  return (
    <nav className="relative">
      {/* Desktop Navigation */}
      <div className="hidden lg:flex items-center gap-7">
        <NavLink to="/" end className={navLinkClass}>
          Home
        </NavLink>

        <NavLink to="/about" className={navLinkClass}>
          About Us
        </NavLink>

        {/* Services Dropdown */}
        <div className="relative group/services py-5">
          <NavLink
            to="/services"
            className={({ isActive }) =>
              `inline-flex items-center gap-1.5 text-[15px] font-medium transition-colors duration-200 hover:text-orange-400 ${
                isActive ? 'text-orange-400' : 'text-white/90'
              }`
            }
            aria-haspopup="true"
          >
            Services
            <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover/services:rotate-180 group-focus-within/services:rotate-180" />
          </NavLink>

          <div className="invisible opacity-0 translate-y-2 pointer-events-none group-hover/services:visible group-hover/services:opacity-100 group-hover/services:translate-y-0 group-hover/services:pointer-events-auto group-focus-within/services:visible group-focus-within/services:opacity-100 group-focus-within/services:translate-y-0 group-focus-within/services:pointer-events-auto transition-all duration-200 absolute left-1/2 top-full z-[100] w-[620px] -translate-x-1/2 rounded-2xl border border-white/10 bg-[#0B1A33] p-4 shadow-2xl shadow-black/30">
            <div className="flex items-center justify-between px-2 pb-3 mb-2 border-b border-white/10">
              <div>
                <p className="text-white font-semibold">
                  Explore our services
                </p>
                <p className="text-xs text-white/45 mt-1">
                  Digital solutions shaped around your business.
                </p>
              </div>

              <Link
                to="/services"
                className="text-xs font-semibold text-orange-400 hover:text-orange-300 inline-flex items-center gap-1"
              >
                All services <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {services.map((service) => {
                const ServiceIcon = service.icon

                return (
                  <Link
                    key={service.slug}
                    to={`/services/${service.slug}`}
                    className="group/item flex items-start gap-3 rounded-xl p-3 hover:bg-white/[0.07] focus-visible:bg-white/[0.07] outline-none transition-colors"
                  >
                    <span className="w-10 h-10 shrink-0 rounded-xl bg-orange-500/15 text-orange-400 flex items-center justify-center group-hover/item:bg-orange-500 group-hover/item:text-white transition-colors">
                      <ServiceIcon className="w-5 h-5" />
                    </span>

                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-white group-hover/item:text-orange-300 transition-colors">
                        {service.title}
                      </span>

                      <span className="block text-xs text-white/45 leading-relaxed mt-1 line-clamp-2">
                        {service.desc}
                      </span>
                    </span>
                  </Link>
                )
              })}
            </div>
          </div>
        </div>

        {/* Remaining Navigation Links */}
        {navItems.slice(2).map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={navLinkClass}
          >
            {item.label}
          </NavLink>
        ))}

        <a
          href="tel:+919871734368"
          className="ml-1 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold shadow-lg shadow-orange-500/25 transition-all"
        >
          <Phone className="w-4 h-4" />
          Call Now
        </a>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="lg:hidden p-2 text-white"
        onClick={() => setOpen((value) => !value)}
        aria-label="Toggle menu"
        aria-expanded={open}
      >
        {open ? (
          <X className="w-6 h-6" />
        ) : (
          <Menu className="w-6 h-6" />
        )}
      </button>

      {/* Mobile Navigation */}
      {open && (
        <div className="absolute top-full right-0 mt-2 w-[min(90vw,340px)] max-h-[80vh] overflow-y-auto bg-[#0B1A33] rounded-2xl shadow-2xl border border-white/10 py-3 z-[100] lg:hidden">
          <NavLink
            to="/"
            end
            onClick={closeMobileMenu}
            className={({ isActive }) =>
              `block px-5 py-2.5 text-sm font-medium ${
                isActive
                  ? 'text-orange-400 bg-white/5'
                  : 'text-white/90 hover:bg-white/5'
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            onClick={closeMobileMenu}
            className={({ isActive }) =>
              `block px-5 py-2.5 text-sm font-medium ${
                isActive
                  ? 'text-orange-400 bg-white/5'
                  : 'text-white/90 hover:bg-white/5'
              }`
            }
          >
            About Us
          </NavLink>

          {/* Mobile Services */}
          <div>
            <div className="flex items-center">
              <NavLink
                to="/services"
                onClick={closeMobileMenu}
                className={({ isActive }) =>
                  `flex-1 px-5 py-2.5 text-sm font-medium ${
                    isActive ? 'text-orange-400' : 'text-white/90'
                  }`
                }
              >
                Services
              </NavLink>

              <button
                type="button"
                onClick={() =>
                  setMobileServicesOpen((value) => !value)
                }
                aria-label="Toggle service links"
                aria-expanded={mobileServicesOpen}
                className="px-5 py-2.5 text-white/70 hover:text-orange-400"
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            {mobileServicesOpen && (
              <div className="mx-3 mb-2 rounded-xl bg-white/[0.05] border border-white/[0.07] p-2">
                {services.map((service) => {
                  const ServiceIcon = service.icon

                  return (
                    <Link
                      key={service.slug}
                      to={`/services/${service.slug}`}
                      onClick={closeMobileMenu}
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/80 hover:text-orange-300 hover:bg-white/[0.06] transition-colors"
                    >
                      <ServiceIcon className="w-4 h-4 text-orange-400 shrink-0" />
                      <span>{service.title}</span>
                    </Link>
                  )
                })}
              </div>
            )}
          </div>

          {/* Remaining Mobile Links */}
          {navItems.slice(2).map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={closeMobileMenu}
              className={({ isActive }) =>
                `block px-5 py-2.5 text-sm font-medium ${
                  isActive
                    ? 'text-orange-400 bg-white/5'
                    : 'text-white/90 hover:bg-white/5'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <div className="px-5 pt-3 pb-1">
            <a
              href="tel:+919871734368"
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
