
import { useEffect } from 'react'
import { ArrowRight, Quote, Star, MapPin, Shield, Globe } from 'lucide-react'
import Button from '../components/Button'
import { testimonials } from '../data/testimonials'
import SectionTitle from '../components/SectionTitle'

export default function Testimonials() {
  useEffect(() => {
    document.title = 'Client Testimonials | TrueWebSoftware'

    const description = document.querySelector(
      'meta[name="description"]'
    )

    if (description) {
      description.setAttribute(
        'content',
        'Read client feedback about websites, applications and digital solutions delivered by TrueWebSoftware.'
      )
    }
  }, [])

  return (
    <>
      {/* HERO */}
      <section className="bg-navy-950 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionTitle
            badge="Client Feedback"
            title={
              <>
                What Our Clients <span className="text-orange-400">Say</span>
              </>
            }
            subtitle="The experiences shared by clients who have worked with True Web Software."
            light
          />
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Heading */}
          <div className="text-center mb-12">
            <span className="inline-block px-5 py-1.5 text-xs font-bold uppercase tracking-wider rounded-xl bg-orange-500 text-white">
              TESTIMONIALS
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1A33] mt-4 mb-2">
              Feedback From Our Clients
            </h2>

            <p className="text-sm text-slate-500 max-w-2xl mx-auto">
              Don't just take our word for it. Explore the experiences shared by clients who have worked with our team.
            </p>
          </div>

          {/* Testimonial Cards */}
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <article
                key={`${testimonial.name}-${index}`}
                className="relative bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                {/* Quote Icon */}
                <div className="flex items-center justify-between mb-4">
                  <Quote className="w-8 h-8 text-orange-300" />

                  <span className="text-xs font-bold text-orange-500 bg-orange-50 px-3 py-1 rounded-full">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* Review */}
                <p className="text-sm text-slate-600 leading-relaxed flex-grow">
                  "{testimonial.text}"
                </p>

                {/* Stars */}
                <div className="flex gap-1 mt-5 mb-5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="w-4 h-4 text-yellow-400 fill-yellow-400"
                    />
                  ))}
                </div>

                {/* Client Details */}
                <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                  <div className="w-11 h-11 shrink-0 rounded-full bg-orange-100 border-2 border-orange-300 text-orange-600 flex items-center justify-center font-bold text-lg shadow-sm">
                    {testimonial.name.charAt(0).toUpperCase()}
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-bold text-sm text-[#0B1A33]">
                      {testimonial.name}
                    </h3>

                    <p className="text-xs text-slate-500 mt-0.5">
                      {testimonial.role}
                    </p>

                    <p className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3 text-orange-500 shrink-0" />
                      {testimonial.location}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-3 mt-10">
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

          {/* CTA */}
          <div className="mt-14 rounded-3xl bg-[#0B1A33] p-8 sm:p-12 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Ready to Build Something Together?
            </h2>

            <p className="text-white/60 text-sm sm:text-base mb-8 max-w-xl mx-auto">
              Tell us about your project and let's discuss how we can help your business grow with the right digital solutions.
            </p>

            <Button to="/contact" size="lg">
              Contact Us <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

        </div>
      </section>
    </>
  )
}
