
import { Link } from 'react-router-dom'
import Navbar from './Navbar'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-[#0B1A33] border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[70px]">
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="flex items-center">
              <img
                src="/truewebsoftware/logo.png"
                alt="TrueWebSoftware"
                className="h-20 w-auto object-contain"
              />
            </div>
          </Link>
          <Navbar />
        </div>
      </div>
    </header>
  )
}
