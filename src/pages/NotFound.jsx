
import { Link } from 'react-router-dom'
import {
  Home,
  ArrowLeft,
  ArrowRight,
  SearchX,
  Compass,
  Globe,
} from 'lucide-react'

export default function NotFound() {
  return (
    <section className="relative min-h-[80vh] overflow-hidden bg-[#F8FAFC] flex items-center justify-center px-4 py-20">

      {/* Background Decoration */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-orange-100/50 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-blue-100/50 rounded-full blur-3xl" />

      <div className="relative max-w-3xl w-full text-center">

        {/* 404 Illustration */}
        <div className="relative mb-8">
          <div className="flex items-center justify-center gap-3 sm:gap-5">

            <span className="text-[100px] sm:text-[150px] leading-none font-extrabold tracking-tighter text-[#0B1A33]">
              4
            </span>

            <div className="relative w-24 h-24 sm:w-36 sm:h-36 rounded-[2rem] bg-orange-500 flex items-center justify-center shadow-2xl shadow-orange-500/25 rotate-12">
              <div className="absolute inset-2 border border-white/20 rounded-[1.5rem]" />
              <SearchX className="relative w-12 h-12 sm:w-20 sm:h-20 text-white" />
            </div>

            <span className="text-[100px] sm:text-[150px] leading-none font-extrabold tracking-tighter text-[#0B1A33]">
              4
            </span>

          </div>

          <div className="flex justify-center mt-5">
            <span className="text-xs font-semibold tracking-[0.25em] text-slate-400 uppercase">
              Page unavailable
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-orange-50 border border-orange-100 text-orange-600 text-xs font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-orange-500" />
            Error 404
          </span>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0B1A33] leading-tight mb-5">
            Oops! Page Not <span className="text-orange-500">Found.</span>
          </h1>

          <p className="max-w-xl mx-auto text-slate-500 text-sm sm:text-base leading-7">
            The page you're looking for might have been removed, had its
            name changed, or is temporarily unavailable. Don't worry,
            let's help you find your way back.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-3">

          <Link
            to="/"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm shadow-lg shadow-orange-500/20 hover:-translate-y-1 transition-all duration-300"
          >
            <Home className="w-4 h-4" />
            Back to Home
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            to="/services"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-slate-200 bg-white hover:border-orange-300 hover:text-orange-500 text-[#0B1A33] font-semibold text-sm hover:-translate-y-1 transition-all duration-300"
          >
            <Compass className="w-4 h-4" />
            Explore Services
          </Link>

        </div>

        {/* Back Link */}
        <button
          type="button"
          onClick={() => window.history.back()}
          className="inline-flex items-center gap-2 mt-9 text-sm font-medium text-slate-400 hover:text-orange-500 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Go Back to Previous Page
        </button>

        {/* Bottom Branding */}
        <div className="flex items-center justify-center gap-2 mt-14 pt-7 border-t border-slate-200">
          <Globe className="w-4 h-4 text-orange-500" />
          <span className="text-xs font-semibold tracking-wide text-slate-400">
            TRUE WEB SOFTWARE
          </span>
        </div>

      </div>
    </section>
  )
}
