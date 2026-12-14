
import { Link } from 'react-router-dom'
import SectionTitle from '../components/SectionTitle'
import Button from '../components/Button'
import { services } from '../data/services'
import { ArrowRight } from 'lucide-react'

export default function Services() {
  return (
    <>
      <section className="bg-navy-950 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionTitle
            badge="Services"
            title="What We Offer"
            subtitle="Comprehensive digital solutions for your business growth"
            light
          />
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <article key={service.slug} className="group bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-xl card-hover reveal hover:border-orange-200 transition-all duration-300">
                  <div className="w-14 h-14 rounded-2xl bg-orange-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h2 className="text-xl font-bold text-navy-900 mb-3">{service.title}</h2>
                  <p className="text-slate-500 mb-5 leading-relaxed text-sm">{service.desc}</p>
                  <ul className="space-y-2 mb-6">
                    {service.offers.slice(0, 3).map(([title]) => (
                      <li key={title} className="flex items-center gap-2 text-sm text-slate-600">
                        <span className="text-orange-500 font-bold">→</span> {title}
                      </li>
                    ))}
                  </ul>
                  <Link to={`/services/${service.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-orange-500 hover:text-orange-600 group/link">
                    Explore service <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                  </Link>
                </article>
              )
            })}
          </div>

          <div className="text-center mt-14">
            <p className="text-slate-500 mb-4">Ready to grow your business?</p>
            <Button to="/contact" size="lg">Get a Free Consultation</Button>
          </div>
        </div>
      </section>
    </>
  )
}
