
import { useEffect } from 'react'
import { ArrowRight, Quote, Star, MapPin } from 'lucide-react'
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
        'Read client feedback about working with TrueWebSoftware on websites, applications and digital solutions.'
      )
    }
  }, [])

  return (
    <>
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

      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
              Testimonials
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1A33] mt-3">
              Feedback From Our Clients
            </h2>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <article
                key={testimonial.name}
                className="bg-white rounded-2xl border border-slate-100 p-8 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <Quote className="w-9 h-9 text-orange-300 mb-5" />

                <p className="text-slate-600 leading-relaxed">
                  "{testimonial.text}"
                </p>

                <div className="flex gap-1 mt-6 mb-5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="w-4 h-4 text-orange-400 fill-orange-400"
                    />
                  ))}
                </div>

                <div className="pt-5 border-t border-slate-100 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </div>

                  <div>
                    {/* <h3 className="font-bold text-[#0B1A33]">
                      {testimonial.name}
                    </h3> */}

                    <p className="text-sm text-slate-500">
                      {testimonial.role}
                    </p>

                    <p className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3" />
                      {testimonial.location}
                    </p>
                  </div>

                  <span className="ml-auto text-xs font-bold text-orange-500">
                    0{index + 1}
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 rounded-3xl bg-[#0B1A33] p-10 sm:p-14 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Build Something Together?
            </h2>

            <p className="text-white/60 mb-8">
              Tell us about your project and let's discuss how we can help.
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
