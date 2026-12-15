
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { testimonials } from '../data/testimonials'
import {
  Rocket, Code2, Smartphone, Brain, Search, Target,
  CheckCircle2, Star, ChevronLeft, ChevronRight, Phone, Mail, MapPin, Clock,
  Shield, Zap, Globe, Award, Smile, X
} from 'lucide-react'

import bebobImage from '../assets/images/bebob.png'
import myServicesImage from '../assets/images/myservicesuae.png'
import lolsExportImage from '../assets/images/lolsexport.png'
import alRayahImage from '../assets/images/alrayah.png'
import valkyrieImage from '../assets/images/valkyrie.png'
import tropicoolImage from '../assets/images/tropicoolhire.png'

const services = [
  {
    icon: Search,
    title: 'AI SEO & GEO',
    slug: 'ai-seo-geo',
    desc: 'Improve your online visibility across traditional search engines and AI-powered platforms with AI SEO and Generative Engine Optimization (GEO). We optimize your website content, technical structure and brand presence to support better search discoverability.',
    items: ['AI Search Optimization', 'Generative Engine Optimization', 'Technical SEO & Content Optimization'],
  },
  {
    icon: Code2,
    title: 'Website Development',
    slug: 'website-development',
    desc: 'Build a professional online presence with custom website development services tailored to your business goals. We create responsive websites, landing pages, and web applications focused on usability, performance, and conversions.',
    items: ['React & Next.js', 'WordPress & Shopify', 'E-commerce Solutions'],
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    slug: 'mobile-app-development',
    desc: 'Turn your app idea into a functional mobile experience with custom iOS and Android app development. We build user-friendly native and cross-platform applications designed to support your business and engage your audience.',
    items: ['React Native', 'Flutter Apps', 'iOS & Android Native'],
  },
  {
    icon: Brain,
    title: 'AI Marketing Solutions',
    slug: 'ai-marketing-solutions',
    desc: 'Make your marketing more efficient with AI-powered solutions and automation. We help businesses streamline customer interactions, capture qualified leads, and improve marketing workflows using intelligent tools and strategies.',
    items: ['AI Chatbots', 'Marketing Automation', 'Lead Generation Funnels'],
  },
  {
    icon: Search,
    title: 'SEO & Content Marketing',
    slug: 'seo-content-marketing',
    desc: 'Improve your website\'s visibility on search engines with SEO and content marketing strategies tailored to your audience. We focus on technical improvements, relevant content, and search optimization to help attract qualified organic traffic.',
    items: ['On-Page & Off-Page SEO', 'SEO Content Strategy', 'Local SEO'],
  },
  {
    icon: Target,
    title: 'Paid Advertising',
    slug: 'paid-advertising',
    desc: 'Reach potential customers through targeted paid advertising campaigns across major digital platforms. We help businesses plan, manage, and optimize advertising campaigns with a focus on lead generation, audience targeting, and efficient ad spending.',
    items: ['Google Ads Management', 'Facebook & Instagram Ads', 'LinkedIn Ads'],
  },
]

const stats = [
  { icon: Rocket, value: '500+', label: 'PROJECTS COMPLETED' },
  { icon: Smile, value: '300+', label: 'HAPPY CLIENTS' },
  { icon: Globe, value: '15+', label: 'COUNTRIES SERVED' },
  { icon: Award, value: '10+', label: 'YEARS EXPERIENCE' },
]

const portfolioImages = [
  { title: 'BeBoB Design', category: 'E-commerce Website', image: bebobImage },
  { title: 'My Services UAE', category: 'Business Website', image: myServicesImage },
  { title: 'LOLs Export', category: 'Business Website', image: lolsExportImage },
  { title: 'Al Rayah', category: 'Service Website', image: alRayahImage },
  { title: 'Valkyrie', category: 'Business Website', image: valkyrieImage },
  { title: 'Tropicool Hire', category: 'Service Website', image: tropicoolImage },
]

export default function Home() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    business: '',
    city: '',
    problem: '',
    goal: '',
    demo: 'Yes - I want a free demo',
  })

  const [testimonialIdx, setTestimonialIdx] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [selectedImage, setSelectedImage] = useState(null)

  // AUTO ROTATE TESTIMONIALS EVERY 3 SECONDS
  useEffect(() => {
    if (!testimonials || testimonials.length <= 1) return

    const timer = window.setInterval(() => {
      setTestimonialIdx((currentIndex) =>
        (currentIndex + 1) % testimonials.length
      )
    }, 3000)

    return () => window.clearInterval(timer)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3500)
  }

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[92vh] bg-[#0B1A33] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="hero-circle" style={{ width: 320, height: 320, top: '8%', left: '5%', animationDelay: '0s' }} />
          <div className="hero-circle" style={{ width: 200, height: 200, top: '15%', left: '12%', animationDelay: '2s' }} />
          <div className="hero-circle" style={{ width: 400, height: 400, bottom: '5%', right: '3%', animationDelay: '1s' }} />
          <div className="hero-circle" style={{ width: 150, height: 150, top: '40%', right: '20%', animationDelay: '3s' }} />

          <div className="hero-particle" style={{ top: '20%', left: '15%', animationDelay: '0s' }} />
          <div className="hero-particle" style={{ top: '35%', left: '40%', animationDelay: '1.5s', width: 4, height: 4 }} />
          <div className="hero-particle" style={{ top: '60%', left: '25%', animationDelay: '3s' }} />
          <div className="hero-particle" style={{ top: '25%', right: '30%', animationDelay: '2s', width: 8, height: 8 }} />
          <div className="hero-particle" style={{ bottom: '30%', right: '15%', animationDelay: '4s' }} />
          <div className="hero-particle" style={{ top: '70%', left: '55%', animationDelay: '1s', width: 5, height: 5 }} />

          <span className="hero-star" style={{ top: '18%', left: '45%', fontSize: 14, animationDelay: '0s' }}>★</span>
          <span className="hero-star" style={{ top: '50%', left: '8%', fontSize: 10, animationDelay: '1.2s' }}>★</span>
          <span className="hero-star" style={{ top: '30%', right: '12%', fontSize: 12, animationDelay: '2.5s' }}>★</span>

          <span className="hero-tech-icon" style={{ top: '12%', right: '8%', fontSize: 28, animationDelay: '0s' }}>⚙</span>
          <span className="hero-tech-icon" style={{ bottom: '25%', left: '8%', fontSize: 22, animationDelay: '2s' }}>◈</span>
          <span className="hero-tech-icon" style={{ top: '55%', right: '25%', fontSize: 18, animationDelay: '4s' }}>⬡</span>

          <div className="hero-rocket" style={{ bottom: '18%', right: '12%', width: 70, height: 70 }}>
            <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full opacity-60">
              <path d="M32 4C32 4 20 20 20 36C20 42 24 48 32 52C40 48 44 42 44 36C44 20 32 4 32 4Z" fill="url(#rocketGrad)" stroke="#8fa6bb" strokeWidth="1.5" />
              <circle cx="32" cy="28" r="6" fill="#2a5d90" />
              <circle cx="32" cy="28" r="3.5" fill="#b8e6ff" />
              <path d="M20 40L12 50L22 42Z" fill="#1f4f84" />
              <path d="M44 40L52 50L42 42Z" fill="#1f4f84" />
              <path d="M28 50L36 50L34 60L30 60Z" fill="#33475c" />
              <defs>
                <linearGradient id="rocketGrad" x1="20" y1="4" x2="44" y2="52">
                  <stop stopColor="#f8fbff" />
                  <stop offset="0.5" stopColor="#d9e7f3" />
                  <stop offset="1" stopColor="#b8cde0" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-20 lg:pb-24">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-7 rounded-xl border border-orange-500/40 bg-orange-500/10 text-orange-400 text-xs font-semibold tracking-wide uppercase">
                <Rocket className="w-3.5 h-3.5" />
                AI-Powered Digital Marketing & Technology Solutions
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-white leading-[1.15] mb-6">
                Grow Your Business{' '}
                <span className="text-orange-400">Digitally</span>
              </h1>

              <p className="text-base sm:text-lg text-white/65 mb-8 max-w-md leading-relaxed">
                At True Web Software, we help startups and growing businesses strengthen their online presence through AI-powered marketing, website development and data-informed digital strategies. From attracting potential customers to building engaging digital experiences, our solutions are designed around your business goals.
              </p>

              <div className="grid grid-cols-2 gap-3 max-w-md">
                {[
                  '10+ Years of Digital Experience',
                  'AI-Powered Lead Generation',
                  'Website & Mobile App Development',
                  'SEO & Paid Advertising',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-[13px] text-white/80">
                    <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="bg-[#13253F]/90 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
                <div className="h-1.5 bg-gradient-to-r from-orange-500 to-orange-400" />

                <div className="p-6 sm:p-7">
                  <div className="flex justify-center mb-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-bold uppercase tracking-wide rounded-xl bg-red-500 text-white">
                      Explore AI Marketing for Your Business
                    </span>
                  </div>

                  <h2 className="text-2xl font-bold text-white text-center mb-1">
                    Discover How AI Can Support Your Marketing
                  </h2>

                  <p className="text-sm text-white/55 text-center mb-5">
                    Share a few details about your business and get a{' '}
                    <span className="text-orange-400 font-semibold">FREE AI marketing demo</span>{' '}
                    to explore how automation and digital strategies can support your business goals.
                  </p>

                  <div className="flex justify-center gap-5 text-xs text-white/45 mb-5">
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-green-400" /> Free
                    </span>
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-green-400" /> No Obligation
                    </span>
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-green-400" /> Quick Response
                    </span>
                  </div>

                  {submitted ? (
                    <div className="text-center py-12">
                      <CheckCircle2 className="w-14 h-14 text-green-400 mx-auto mb-3" />
                      <p className="text-white font-semibold text-lg">Thank you!</p>
                      <p className="text-white/60 text-sm mt-1">
                        We will contact you within 2 hours.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          required
                          placeholder="Full Name"
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/35 text-sm focus:outline-none focus:border-orange-500 transition"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                        />

                        <input
                          required
                          type="tel"
                          placeholder="Phone Number"
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/35 text-sm focus:outline-none focus:border-orange-500 transition"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <select
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white/60 text-sm focus:outline-none focus:border-orange-500"
                          value={form.business}
                          onChange={(e) => setForm({ ...form, business: e.target.value })}
                        >
                          <option value="">Select Business Type</option>
                          <option>Startup</option>
                          <option>SME</option>
                          <option>E-commerce</option>
                          <option>Service Business</option>
                          <option>Other</option>
                        </select>

                        <input
                          placeholder="City"
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/35 text-sm focus:outline-none focus:border-orange-500 transition"
                          value={form.city}
                          onChange={(e) => setForm({ ...form, city: e.target.value })}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <select
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white/60 text-sm focus:outline-none focus:border-orange-500"
                          value={form.problem}
                          onChange={(e) => setForm({ ...form, problem: e.target.value })}
                        >
                          <option value="">Select Your Main Problem</option>
                          <option>Not enough leads</option>
                          <option>Website not converting</option>
                          <option>High ad cost</option>
                          <option>No online presence</option>
                        </select>

                        <select
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white/60 text-sm focus:outline-none focus:border-orange-500"
                          value={form.goal}
                          onChange={(e) => setForm({ ...form, goal: e.target.value })}
                        >
                          <option value="">Select Your Goal</option>
                          <option>More leads</option>
                          <option>More sales</option>
                          <option>Brand awareness</option>
                          <option>App / Website</option>
                        </select>
                      </div>

                      <select
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white/60 text-sm focus:outline-none focus:border-orange-500"
                        value={form.demo}
                        onChange={(e) => setForm({ ...form, demo: e.target.value })}
                      >
                        <option>Yes - I want a free demo</option>
                        <option>Just exploring</option>
                        <option>Need pricing first</option>
                      </select>

                      <button
                        type="submit"
                        className="w-full mt-1 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm shadow-lg shadow-orange-500/30 transition-all"
                      >
                        REQUEST YOUR FREE DEMO →
                      </button>

                      <div className="flex justify-center gap-4 text-[11px] text-white/35 pt-1">
                        <span className="flex items-center gap-1">
                          <Shield className="w-3 h-3" /> 100% Secure
                        </span>
                        <span className="flex items-center gap-1">
                          <Zap className="w-3 h-3" /> No Spam
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" /> Respond in 2 hrs
                        </span>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section id="about" className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block px-5 py-1.5 mb-4 text-xs font-bold tracking-wider uppercase rounded-xl bg-orange-500 text-white">
              ABOUT True Web Software
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1A33] mb-2">
              Who We Are
            </h2>

            <p className="text-slate-500">
              Your Digital Partner for Business Growth
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center reveal">
            <div>
              <h3 className="text-2xl font-bold text-[#0B1A33] mb-4 relative inline-block">
                A Decade of Digital Experience
                <span className="absolute -bottom-1.5 left-0 w-14 h-[3px] bg-orange-500 rounded-xl" />
              </h3>

              <p className="text-slate-600 mb-4 leading-relaxed text-[15px]">
                True Web Software is a digital marketing and software development agency based in Ghaziabad, India. We help startups, small businesses, and growing companies strengthen their digital presence through custom web solutions, AI-powered marketing strategies, and technology-driven services.
              </p>

              <p className="text-slate-600 mb-6 leading-relaxed text-[15px]">
                Our team brings together development expertise, creative thinking, and digital marketing knowledge to build websites, mobile applications, AI SEO & GEO, and marketing campaigns aligned with business goals. From developing your digital platform to attracting potential customers, we focus on creating practical solutions that support long-term business growth.
              </p>

              <div className="grid grid-cols-2 gap-3 mb-8">
                {[
                  '100% Customized Solutions',
                  'Startup-Friendly Pricing',
                  'Business-Focused Strategies',
                  'Ongoing Technical Support',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white border border-slate-100 text-sm text-slate-700 shadow-sm">
                    <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="bg-white rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-slate-100/80 text-center hover:shadow-md transition-shadow card-hover reveal">
                  <s.icon className="w-8 h-8 text-orange-500 mx-auto mb-3" strokeWidth={1.5} />
                  <div className="text-3xl font-bold text-[#0B1A33] mb-1">
                    {s.value}
                  </div>
                  <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1A33] mb-2">
              What We Offer
            </h2>
            <p className="text-slate-500">
              Comprehensive digital solutions for your business growth
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <Link
                to={`/services/${s.slug}`}
                key={s.title}
                className="group relative block bg-white rounded-2xl p-7 border border-slate-100 shadow-sm hover:shadow-xl hover:border-orange-100 transition-all duration-300 overflow-hidden card-hover reveal"
              >
                <div className="absolute -top-6 -right-6 w-28 h-28 rounded-xl bg-orange-50 group-hover:bg-orange-100/80 transition-colors" />

                <div className="relative">
                  <div className="w-12 h-12 rounded-xl bg-orange-500 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform shadow-md shadow-orange-500/20">
                    <s.icon className="w-6 h-6 text-white" />
                  </div>

                  <h3 className="text-lg font-bold text-[#0B1A33] mb-2">
                    {s.title}
                  </h3>

                  <p className="text-sm text-slate-500 mb-4 leading-relaxed">
                    {s.desc}
                  </p>

                  <ul className="space-y-1.5">
                    {s.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-slate-600">
                        <span className="text-orange-500 font-medium">→</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className="py-20 bg-[#0B1A33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block px-5 py-1.5 mb-4 text-xs font-bold tracking-wider uppercase rounded-xl border border-orange-500/50 text-orange-400">
              PORTFOLIO
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">
              Our Recent Work
            </h2>

            <p className="text-white/50">
              Check out some of our successful projects
            </p>
          </div>

          {/* Project Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {portfolioImages.map((project, index) => (
              <button
                key={project.title}
                type="button"
                onClick={() => setSelectedImage(project)}
                className="group w-full text-left bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-2xl hover:-translate-y-2 hover:border-orange-200 transition-all duration-300"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 p-3">
                  <div className="w-full h-full bg-white rounded-xl overflow-hidden flex items-center justify-center">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Project Number */}
                  <span className="absolute top-5 left-5 bg-white/95 backdrop-blur-sm text-slate-800 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-5">
                  <span className="inline-block text-orange-600 bg-orange-50 text-xs font-semibold px-3 py-1.5 rounded-full">
                    {project.category}
                  </span>

                  <h3 className="text-lg font-bold text-slate-900 mt-4 group-hover:text-orange-600 transition-colors duration-300">
                    {project.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>

          {/* View All Projects */}
          <div className="text-center mt-12">
            <Link
              to="/portfolio"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm transition-all duration-300 shadow-lg shadow-orange-500/20"
            >
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* IMAGE PREVIEW POPUP */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[99999] bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-orange-500 transition-colors"
            aria-label="Close image preview"
          >
            <X size={24} />
          </button>

          <div
            className="w-full max-w-6xl flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="max-w-full max-h-[80vh] object-contain rounded-xl"
            />

            <div className="text-center mt-5">
              <p className="text-orange-400 text-sm font-medium">
                {selectedImage.category}
              </p>

              <h3 className="text-white text-xl md:text-2xl font-bold mt-1">
                {selectedImage.title}
              </h3>
            </div>
          </div>
        </div>
      )}

      {/* TESTIMONIALS */}
      <section
        id="testimonials"
        className="py-16 sm:py-20 bg-gradient-to-br from-[#F7FAFD] to-[#dde0e5]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Heading */}
          <div className="text-center mb-10">
            <span className="inline-block px-5 py-1.5 mb-4 text-xs font-bold tracking-wider uppercase rounded-xl bg-orange-500 text-white">
              TESTIMONIALS
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1A33] mb-2">
              What Our Clients Say
            </h2>

            <p className="text-slate-500 text-sm">
              Don't just take our word for it. Here's what our happy clients have to say about working with us.
            </p>
          </div>

          {/* Testimonial Card */}
          <div className="relative max-w-4xl mx-auto px-0 sm:px-12">

            {/* Previous Arrow */}
            <button
              type="button"
              onClick={() =>
                setTestimonialIdx((i) =>
                  i === 0 ? testimonials.length - 1 : i - 1
                )
              }
              aria-label="Previous testimonial"
              className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-orange-500 hover:bg-orange-600 text-white items-center justify-center shadow-lg shadow-orange-200 transition-all hover:scale-105"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="relative bg-white rounded-2xl sm:rounded-3xl px-6 sm:px-10 py-7 sm:py-8 min-h-[260px] sm:min-h-[280px] flex flex-col justify-center shadow-[0_8px_35px_rgba(15,23,42,0.07)] border border-slate-100">

              {/* Quote */}
              <div className="absolute top-3 left-5 sm:top-5 sm:left-8 text-orange-100 text-6xl font-serif leading-none select-none">
                "
              </div>

              {/* Review Text */}
              <p className="relative z-10 text-center text-lg sm:text-xl italic text-slate-600 leading-relaxed mb-5 pt-3">
                {testimonials[testimonialIdx].text}
              </p>

              {/* Stars */}
              <div className="flex justify-center gap-1 mb-5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>

              {/* Client Details */}
              <div className="flex items-center justify-center gap-3">
                <div className="w-12 h-12 shrink-0 rounded-full bg-orange-100 border-2 border-orange-400 flex items-center justify-center text-orange-600 font-bold text-xl shadow-sm">
                  {testimonials[testimonialIdx].name.charAt(0)}
                </div>

                <div className="text-left">
                  <h3 className="text-base font-bold text-[#0B1A33]">
                    {testimonials[testimonialIdx].name}
                  </h3>

                  <p className="text-xs text-slate-500 mt-0.5">
                    {testimonials[testimonialIdx].role}
                  </p>

                  <div className="flex items-center gap-1 text-xs text-slate-400 mt-1">
                    <MapPin className="w-3 h-3 text-orange-500" />
                    {testimonials[testimonialIdx].location}
                  </div>
                </div>
              </div>
            </div>

            {/* Next Arrow */}
            <button
              type="button"
              onClick={() =>
                setTestimonialIdx((i) =>
                  i === testimonials.length - 1 ? 0 : i + 1
                )
              }
              aria-label="Next testimonial"
              className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-orange-500 hover:bg-orange-600 text-white items-center justify-center shadow-lg shadow-orange-200 transition-all hover:scale-105"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Mobile Arrows */}
          <div className="flex sm:hidden justify-center gap-4 mt-4">
            <button
              type="button"
              onClick={() =>
                setTestimonialIdx((i) =>
                  i === 0 ? testimonials.length - 1 : i - 1
                )
              }
              aria-label="Previous testimonial"
              className="w-9 h-9 rounded-full bg-orange-500 text-white flex items-center justify-center shadow-md"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() =>
                setTestimonialIdx((i) =>
                  i === testimonials.length - 1 ? 0 : i + 1
                )
              }
              aria-label="Next testimonial"
              className="w-9 h-9 rounded-full bg-orange-500 text-white flex items-center justify-center shadow-md"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center items-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setTestimonialIdx(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`rounded-full transition-all duration-300 ${testimonialIdx === i
                    ? 'w-4 h-4 bg-orange-500 shadow-md shadow-orange-200'
                    : 'w-2.5 h-2.5 bg-slate-300 hover:bg-orange-300'
                  }`}
              />
            ))}
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-3 mt-7">
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-slate-100 shadow-sm text-sm text-slate-600">
              <Shield className="w-4 h-4 text-orange-500" />
              500+ Happy Clients
            </div>

            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-slate-100 shadow-sm text-sm text-slate-600">
              <Star className="w-4 h-4 text-orange-500 fill-orange-500" />
              4.9/5 Average Rating
            </div>

            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-slate-100 shadow-sm text-sm text-slate-600">
              <Globe className="w-4 h-4 text-orange-500" />
              Pan India Service
            </div>
          </div>

          {/* Read All Testimonials */}
          <div className="text-center mt-6">
            <Link
              to="/testimonials"
              className="inline-flex items-center gap-1 text-orange-600 font-semibold text-sm hover:text-orange-700 transition-colors"
            >
              Read all testimonials
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>

      {/* CONTACT INFO */}
      <section id="contact" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Phone,
                title: 'Phone',
                value: '+91 9871734368',
                href: 'tel:+919871734368',
              },
              {
                icon: Mail,
                title: 'Email',
                value: 'info@truewebsoftware.com',
                href: 'mailto:info@truewebsoftware.com',
              },
              {
                icon: MapPin,
                title: 'Location',
                value: 'III H-198, Second Floor, Office No. - 2, Rakesh Marg, Nehru Nagar, Ghaziabad - 201001',
              },
              {
                icon: Clock,
                title: 'Working Hours',
                value: 'Mon – Sat: 10:00 AM – 7:00 PM\nSunday: Closed',
              },
            ].map((c) => (
              <div key={c.title} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm text-center hover:shadow-md transition-shadow card-hover reveal">
                <div className="w-12 h-12 rounded-xl bg-orange-500 flex items-center justify-center mx-auto mb-4 shadow-md shadow-orange-500/20">
                  <c.icon className="w-5 h-5 text-white" />
                </div>

                <h4 className="font-semibold text-[#0B1A33] mb-1">
                  {c.title}
                </h4>

                {c.href ? (
                  <a
                    href={c.href}
                    className="text-sm text-slate-500 hover:text-orange-500 whitespace-pre-line"
                  >
                    {c.value}
                  </a>
                ) : (
                  <p className="text-sm text-slate-500 whitespace-pre-line">
                    {c.value}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}