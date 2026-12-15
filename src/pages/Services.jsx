
import { Link } from 'react-router-dom'
import SectionTitle from '../components/SectionTitle'
import Button from '../components/Button'
import { services } from '../data/services'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

export default function Services() {
  return (
    <>
      {/* Hero Banner */}
      <section className="bg-navy-950 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionTitle
            badge="Our Services"
            title="What We Offer"
            subtitle="Comprehensive digital solutions for your business growth"
            light
          />
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Intro */}
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="inline-block px-4 py-1.5 mb-4 rounded-xl bg-orange-50 text-orange-600 text-xs font-bold uppercase tracking-wider">
              What We Do
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1A33] mb-4">
              Digital Services Built Around Your Goals
            </h2>

            <p className="text-slate-500 leading-relaxed">
              From websites and applications to digital marketing and AI-powered solutions,
              we help businesses build, improve and grow their digital presence.
            </p>
          </div>

          {/* Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon

              return (
                <article
                  key={service.slug}
                  className="group relative bg-white rounded-2xl p-7 sm:p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:border-orange-200 transition-all duration-300 overflow-hidden card-hover reveal"
                >
                  {/* Decorative Shape */}
                  <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-orange-50 group-hover:bg-orange-100/80 transition-colors duration-300" />

                  <div className="relative">
                    {/* Icon and Number */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-orange-500 flex items-center justify-center shadow-md shadow-orange-500/20 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-7 h-7 text-white" />
                      </div>

                      <span className="text-2xl font-bold text-orange-500/20">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    {/* Content */}
                    <h2 className="text-xl font-bold text-[#0B1A33] mb-3 group-hover:text-orange-600 transition-colors">
                      {service.title}
                    </h2>

                    <p className="text-slate-500 mb-6 leading-relaxed text-sm min-h-[66px]">
                      {service.desc}
                    </p>

                    {/* Service Features */}
                    <ul className="space-y-3 mb-7">
                      {service.offers.slice(0, 3).map(([title]) => (
                        <li
                          key={title}
                          className="flex items-start gap-2.5 text-sm text-slate-600"
                        >
                          <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                          <span>{title}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Explore Link */}
                    <div className="pt-5 border-t border-slate-100">
                      <Link
                        to={`/services/${service.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-orange-500 hover:text-orange-600 group/link"
                      >
                        Explore service
                        <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>

          {/* CTA */}
          <div className="mt-16 rounded-3xl bg-[#0B1A33] px-7 py-12 sm:px-12 text-center relative overflow-hidden">
            <div className="absolute w-64 h-64 rounded-full bg-orange-500/10 blur-3xl -top-28 -right-16" />
            <div className="absolute w-64 h-64 rounded-full bg-blue-500/10 blur-3xl -bottom-32 -left-16" />

            <div className="relative max-w-2xl mx-auto">
              <span className="inline-block px-4 py-1.5 mb-4 rounded-xl bg-orange-500/15 border border-orange-400/20 text-orange-300 text-xs font-bold tracking-wider uppercase">
                Let's Work Together
              </span>

              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Ready to Grow Your Business?
              </h2>

              <p className="text-white/60 leading-relaxed mb-8">
                Tell us about your goals and requirements. Our team will help
                you identify the right digital solution for your business.
              </p>

              <Button to="/contact" size="lg">
                Get a Free Consultation
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

        </div>
      </section>
    </>
  )
}
