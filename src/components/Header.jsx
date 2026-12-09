import { Link } from 'react-router-dom'
import Navbar from './Navbar'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-[#0B1A33] border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[70px]">
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/30 group-hover:scale-105 transition-transform">
              <span className="text-white font-bold text-lg">T</span>
            </div>
            <div className="flex flex-col">
              <span className="text-white font-bold text-lg leading-tight tracking-tight">
                True<span className="text-orange-400">Web</span>Software
              </span>
              <span className="text-[9px] text-white/45 tracking-wider uppercase">
                You Imagine · We Create
              </span>
            </div>
          </Link>
          <Navbar />
        </div>
      </div>
    </header>
  )
}
