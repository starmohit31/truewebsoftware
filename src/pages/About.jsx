import { CheckCircle2, Rocket, Star, Globe, Award, Users, Target, Heart } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import Button from '../components/Button'

const values = [
  { icon: Target, title: 'Result-Driven', desc: 'Every campaign and product is measured by real business outcomes.' },
  { icon: Heart, title: 'Client First', desc: 'We treat every project as a partnership, not a transaction.' },
  { icon: Users, title: 'Transparent', desc: 'Clear communication, honest timelines, and no hidden costs.' },
  { icon: Rocket, title: 'Innovation', desc: 'We stay ahead with AI, modern stacks, and continuous learning.' },
]

export default function About() {
  return (
    <>
      <section className="bg-navy-950 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionTitle badge="About Us" title="Who We Are" subtitle="Your trusted partner for digital growth" light />
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-4">
                10+ Years of Digital Excellence
              </h2>
              <p className="text-slate-600 mb-4 leading-relaxed">
                TrueWebSoftware is a leading digital marketing and development agency based in Noida, India. We specialize in helping small businesses and startups achieve remarkable growth through AI-powered marketing strategies, custom software development, and result-driven solutions.
              </p>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Founded with a simple mission — make professional digital services accessible and affordable for growing businesses — we have delivered 500+ projects across 15+ countries. Our team blends creativity, technology, and marketing expertise to build products and campaigns that convert.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {['100% Customized Solutions', 'Affordable for Startups', 'Result-Driven Approach', '24/7 Support'].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
              <Button to="/contact">Get in Touch</Button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Rocket, value: '500+', label: 'Projects Completed' },
                { icon: Star, value: '300+', label: 'Happy Clients' },
                { icon: Globe, value: '15+', label: 'Countries Served' },
                { icon: Award, value: '10+', label: 'Years Experience' },
              ].map((s) => (
                <div key={s.label} className="bg-slate-50 rounded-2xl p-6 text-center border card-hover reveal border-slate-100">
                  <s.icon className="w-8 h-8 text-orange-500 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-navy-900">{s.value}</div>
                  <div className="text-xs font-medium text-slate-500 uppercase tracking-wide mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title="Our Values" subtitle="The principles that guide every project we take on" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm text-center">
                <div className="w-12 h-12 rounded-xl bg-orange-500 flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">{v.title}</h3>
                <p className="text-sm text-slate-500">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
