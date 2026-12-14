
import { CheckCircle2, Rocket, Star, Globe, Award, Users, Target, Heart } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import Button from '../components/Button'

const values = [
  { icon: Target, title: 'Result-Driven', desc: 'We focus on meaningful business outcomes. From digital marketing campaigns to software development, our approach prioritizes practical solutions that support measurable business goals.' },
  { icon: Heart, title: 'Client-Focused', desc: 'We believe successful projects start with understanding our clients. We work closely with every business to understand its needs, maintain collaboration, and deliver solutions aligned with its objectives.' },
  { icon: Users, title: 'Transparency', desc: 'We value honest communication at every stage of a project. Our clients receive clear updates, realistic timelines, and transparent pricing without unexpected costs.' },
  { icon: Rocket, title: 'Continuous Innovation', desc: 'Technology keeps evolving, and so do we. We explore modern development tools, AI-powered technologies, and emerging digital strategies to build relevant and effective solutions.' },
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
                A Decade of Digital Experience
              </h2>
              <p className="text-slate-600 mb-4 leading-relaxed">
                True Web Software is a digital marketing and software development agency based in Ghaziabad, India. We help startups, small businesses, and growing companies strengthen their digital presence through custom web solutions, AI-powered marketing strategies, and technology-driven services.
              </p>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Our team brings together development expertise, creative thinking, and digital marketing knowledge to build websites, mobile applications, SaaS platforms, and marketing campaigns aligned with business goals. From developing your digital platform to attracting potential customers, we focus on creating practical solutions that support long-term business growth.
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
          <SectionTitle title="Our Values" subtitle="The Principles Behind Every Project We Deliver" />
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
