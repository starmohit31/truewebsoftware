
import {
  CheckCircle2,
  Rocket,
  Star,
  Globe,
  Award,
  Users,
  Target,
  Heart,
  ArrowRight,
} from 'lucide-react'

import SectionTitle from '../components/SectionTitle'
import Button from '../components/Button'

const values = [
  {
    icon: Target,
    title: 'Result-Driven',
    desc: 'We focus on meaningful business outcomes. From digital marketing campaigns to software development, our approach prioritizes practical solutions that support measurable business goals.',
  },
  {
    icon: Heart,
    title: 'Client-Focused',
    desc: 'We believe successful projects start with understanding our clients. We work closely with every business to understand its needs, maintain collaboration, and deliver solutions aligned with its objectives.',
  },
  {
    icon: Users,
    title: 'Transparency',
    desc: 'We value honest communication at every stage of a project. Our clients receive clear updates, realistic timelines, and transparent pricing without unexpected costs.',
  },
  {
    icon: Rocket,
    title: 'Continuous Innovation',
    desc: 'Technology keeps evolving, and so do we. We explore modern development tools, AI-powered technologies, and emerging digital strategies to build relevant and effective solutions.',
  },
]

const stats = [
  { icon: Rocket, value: '500+', label: 'Projects Completed' },
  { icon: Star, value: '300+', label: 'Happy Clients' },
  { icon: Globe, value: '15+', label: 'Countries Served' },
  { icon: Award, value: '10+', label: 'Years Experience' },
]

const highlights = [
  '100% Customized Solutions',
  'Affordable for Startups',
  'Result-Driven Approach',
  '24/7 Support',
]

export default function About() {
  return (
    <>
      {/* Hero Banner */}
      <section className="bg-navy-950 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionTitle
            badge="About Us"
            title="Who We Are"
            subtitle="Your trusted partner for digital growth"
            light
          />
        </div>
      </section>

      {/* About Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* About Content */}
            <div className="reveal">
              <span className="inline-block px-4 py-1.5 mb-4 text-xs font-bold tracking-wider uppercase rounded-xl bg-orange-50 text-orange-600">
                About TrueWebSoftware
              </span>

              <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1A33] mb-5 leading-tight">
                A Decade of Digital Experience
              </h2>

              <p className="text-slate-600 mb-4 leading-relaxed">
                True Web Software is a digital marketing and software development agency based in Ghaziabad, India. We help startups, small businesses, and growing companies strengthen their digital presence through custom web solutions, AI-powered marketing strategies, and technology-driven services.
              </p>

              <p className="text-slate-600 mb-6 leading-relaxed">
                Our team brings together development expertise, creative thinking, and digital marketing knowledge to build websites, mobile applications, AI SEO & GEO, and marketing campaigns aligned with business goals. From developing your digital platform to attracting potential customers, we focus on creating practical solutions that support long-term business growth.
              </p>

              {/* Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <Button to="/contact" size="md">
                Get in Touch
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>

            {/* Statistics */}
            <div className="relative reveal reveal-delay-2">
              <div className="absolute -top-5 -right-5 w-32 h-32 bg-orange-100/70 rounded-full blur-2xl" />
              <div className="absolute -bottom-5 -left-5 w-32 h-32 bg-blue-100/70 rounded-full blur-2xl" />

              <div className="relative grid grid-cols-2 gap-4">
                {stats.map((stat, index) => {
                  const StatIcon = stat.icon

                  return (
                    <div
                      key={stat.label}
                      className="group bg-[#F8FAFC] rounded-2xl p-6 sm:p-8 text-center border border-slate-100 hover:border-orange-200 hover:bg-white hover:shadow-xl transition-all duration-300 card-hover"
                    >
                      <div className="w-14 h-14 rounded-2xl bg-orange-500 flex items-center justify-center mx-auto mb-4 shadow-md shadow-orange-500/20 group-hover:scale-110 transition-transform duration-300">
                        <StatIcon className="w-7 h-7 text-white" />
                      </div>

                      <div className="text-3xl sm:text-4xl font-bold text-[#0B1A33] mb-1">
                        {stat.value}
                      </div>

                      <div className="text-xs sm:text-sm font-semibold text-slate-500 uppercase tracking-wide">
                        {stat.label}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="inline-block px-4 py-1.5 mb-4 rounded-xl bg-orange-50 text-orange-600 text-xs font-bold uppercase tracking-wider">
              What Drives Us
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1A33] mb-4">
              Our Values
            </h2>

            <p className="text-slate-500 leading-relaxed">
              The principles behind every project we deliver and every relationship we build.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const ValueIcon = value.icon

              return (
                <article
                  key={value.title}
                  className="group relative bg-white rounded-2xl p-7 border border-slate-100 shadow-sm hover:shadow-xl hover:border-orange-200 transition-all duration-300 overflow-hidden card-hover reveal"
                >
                  <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-orange-50 group-hover:bg-orange-100/80 transition-colors" />

                  <div className="relative">
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-13 h-13 rounded-2xl bg-orange-500 flex items-center justify-center shadow-md shadow-orange-500/20 group-hover:scale-110 transition-transform duration-300">
                        <ValueIcon className="w-6 h-6 text-white" />
                      </div>

                      <span className="text-2xl font-bold text-orange-500/20">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#0B1A33] mb-3 group-hover:text-orange-600 transition-colors">
                      {value.title}
                    </h3>

                    <p className="text-sm text-slate-500 leading-relaxed">
                      {value.desc}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-[#0B1A33] px-7 py-12 sm:px-12 sm:py-14 text-center">
            <div className="absolute w-64 h-64 rounded-full bg-orange-500/10 blur-3xl -top-28 -right-16" />
            <div className="absolute w-64 h-64 rounded-full bg-blue-500/10 blur-3xl -bottom-32 -left-16" />

            <div className="relative max-w-2xl mx-auto">
              <span className="inline-block px-4 py-1.5 mb-4 rounded-xl bg-orange-500/15 border border-orange-400/20 text-orange-300 text-xs font-bold tracking-wider uppercase">
                Let's Work Together
              </span>

              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Let's Build Something That Moves Your Business Forward
              </h2>

              <p className="text-white/60 leading-relaxed mb-8">
                Have an idea or a business challenge? Let's discuss how the right digital solutions can help you move forward.
              </p>

              <Button to="/contact" size="lg">
                Start a Conversation
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
