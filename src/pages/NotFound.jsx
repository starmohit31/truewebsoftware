
import { Link } from 'react-router-dom'
import { Home, ArrowLeft, ArrowRight, SearchX } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="min-h-[75vh] bg-[#F8FAFC] flex items-center justify-center px-4 py-20">
      <div className="max-w-3xl w-full text-center">

        {/* 404 Illustration */}
        <div className="relative mb-8">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-56 h-56 bg-orange-500/10 rounded-full blur-3xl" />
          </div>

          <div className="relative flex items-center justify-center gap-3">
            <span className="text-8xl sm:text-9xl font-extrabold text-[#0B1A33]">
              4
            </span>

            <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-3xl bg-orange-500 flex items-center justify-center shadow-xl shadow-orange-500/25 rotate-12">
              <SearchX className="w-12 h-12 sm:w-16 sm:h-16 text-white" />
            </div>

            <span className="text-8xl sm:text-9xl font-extrabold text-[#0B1A33]">
              4
            </span>
          </div>
        </div>

        {/* Content */}
        <span className="inline-flex items-center gap-2 px-4 py-1.5 mb-5 rounded-full bg-orange-50 text-orange-600 text-xs font-bold uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
          Error 404
        </span>

        <h1 className="text-3xl sm:text-5xl font-bold text-[#0B1A33] mb-5">
          Oops! Page Not Found
        </h1>

        <p className="max-w-xl mx-auto text-slate-500 leading-relaxed mb-9">
          The page you're looking for might have been removed, had its name
          changed, or is temporarily unavailable.
          Let's get you back on track.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm shadow-lg shadow-orange-500/20 transition-all"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </Link>

          <Link
            to="/services"
            className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full border border-slate-200 bg-white hover:border-orange-300 hover:text-orange-500 text-[#0B1A33] font-semibold text-sm transition-all"
          >
            Explore Services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Back Link */}
        <button
          type="button"
          onClick={() => window.history.back()}
          className="inline-flex items-center gap-2 mt-8 text-sm text-slate-400 hover:text-orange-500 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Go Back
        </button>

      </div>
    </section>
  )
}
